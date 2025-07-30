import { useLocation } from "react-router-dom";
import { useState } from "react";
import { validateSupermarketAddress } from "../../utils/validateAdress";
import { getOrCreateSupermarket } from "../../utils/getOrCreateSupermarket";
import { getOrCreateProduct } from "../../utils/getOrCreateProduct";
import { v4 as uuidv4 } from "uuid";
import axiosInstance from "../../axiosRequest/axiosInstance";

import { XCircleIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router";

const categories = [
    "Fruits & vegetables",
    "Meat & fish",
    "Dairy, eggs & fresh convenience food",
    "Bread, pastries & breakfast",
    "Pasta, condiments & canned food",
    "Snacks & sweets",
    "Frozen food",
    "Drinks, coffee & tea",
    "Wine, beer & spirits",
    "Drugstore & cosmetics",
    "Laundry & cleaning",
    "Baby & kids",
    "Pets",
    "Household & living",
    "Clothing & accessories",
];

const EditReceiptPage = () => {
    const { state } = useLocation();
    const [receipt, setReceipt] = useState(
        state?.receiptData || { products: [] }
    );
    const photoBlob = state?.photoBlob || null;
    const [confirmed, setConfirmed] = useState(false);
    const [errors, setErrors] = useState({});
    const [generalError, setGeneralError] = useState(null);
    const navigate = useNavigate();

    const updateGeneral = (field, value) => {
        setReceipt((prev) => ({ ...prev, [field]: value }));
    };

    const updateSupermarket = (field, value) => {
        setReceipt((prev) => ({
            ...prev,
            supermarket: {
                ...prev.supermarket,
                [field]: value,
            },
        }));
    };

    const updateProduct = (index, field, value) => {
        const updated = [...receipt.products];
        updated[index][field] = value;
        setReceipt((prev) => ({ ...prev, products: updated }));
    };

    const deleteProduct = (index) => {
        const updated = [...receipt.products];
        updated.splice(index, 1);
        setReceipt((prev) => ({ ...prev, products: updated }));
    };

    const addProduct = () => {
        setReceipt((prev) => ({
            ...prev,
            products: [
                ...prev.products,
                {
                    name: "",
                    category: null,
                    amount: 1,
                    price: 0,
                    discount: 0,
                    total_price: 0,
                    date: prev.receipt_date,
                    confidence_score: 1,
                    remark: null,
                },
            ],
        }));
    };

    const validateInputs = () => {
        const newErrors = {};

        if (!receipt.supermarket?.name?.trim()) {
            newErrors.supermarketName = "Supermarket name is required.";
        }

        if (!receipt.receipt_date?.trim()) {
            newErrors.receiptDate = "Receipt date is required.";
        }

        if (
            receipt.total === undefined ||
            receipt.total === "" ||
            isNaN(receipt.total)
        ) {
            newErrors.total = "Total must be a valid number.";
        }

        receipt.products.forEach((product, index) => {
            const pErrors = {};

            if (!product.name?.trim()) {
                pErrors.name = "Name is required.";
            }

            if (!product.category?.trim()) {
                pErrors.category = "Category is required.";
            }

            if (
                product.amount === "" ||
                isNaN(product.amount) ||
                product.amount <= 0
            ) {
                pErrors.amount = "Valid amount is required.";
            }

            if (
                product.price === "" ||
                isNaN(product.price) ||
                product.price < 0
            ) {
                pErrors.price = "Price must be a non-negative number.";
            }

            if (
                product.total_price === "" ||
                isNaN(product.total_price) ||
                product.total_price < 0
            ) {
                pErrors.total_price =
                    "Total price must be a valid non-negative number.";
            }

            if (Object.keys(pErrors).length > 0) {
                newErrors[`product_${index}`] = pErrors;
            }
        });

        return newErrors;
    };

    const safeParseIntOrDefault = (value, fallback = 1) => {
        const parsed = parseInt(value);
        return isNaN(parsed) ? fallback : parsed;
    };

    const handleSubmit = async () => {
        setGeneralError(null);
        try {
            const validationErrors = validateInputs();
            setErrors(validationErrors);

            if (Object.keys(validationErrors).length > 0) {
                return;
            }

            const retailChainName =
                receipt.supermarket?.retail_chain?.name || "";
            const retailChainId = receipt.supermarket?.retail_chain?.id;
            const supermarketName = receipt.supermarket?.name || "";

            if (retailChainName && supermarketName) {
                const addressResult = await validateSupermarketAddress(
                    retailChainName,
                    supermarketName
                );

                if (!addressResult || addressResult.error) {
                    setErrors((prev) => ({
                        ...prev,
                        supermarketName:
                            "Could not verify supermarket address.",
                    }));
                    setGeneralError("Address verification failed.");
                    return;
                }

                const formattedAddress = {
                    street: addressResult.street || "",
                    house_number: safeParseIntOrDefault(
                        addressResult.houseNumber,
                        1
                    ),
                    zip_code: addressResult.zipcode || "",
                    city: addressResult.city || "",
                    lat: addressResult.lat || "",
                    lng: addressResult.lon || "",
                };

                const supermarketPayload = {
                    name: supermarketName,
                    retail_chain: retailChainId,
                    address_create: formattedAddress,
                };

                const supermarketId = await getOrCreateSupermarket(
                    supermarketPayload
                );

                if (!photoBlob) {
                    setGeneralError("No photo available for this receipt.");
                    return;
                }

                const uniqueFilename = `receipt_${uuidv4()}.jpg`;

                const formData = new FormData();
                formData.append("supermarket_id", supermarketId);
                formData.append("total", receipt.total || 0);
                formData.append(
                    "receipt_date",
                    receipt.receipt_date ||
                        new Date().toISOString().split("T")[0]
                );
                formData.append("image", photoBlob, uniqueFilename);

                let receiptId = null;

                try {
                    const response = await axiosInstance.post(
                        "receipts/",
                        formData,
                        {
                            headers: { "Content-Type": "multipart/form-data" },
                        }
                    );
                    receiptId = response.data.id;
                } catch (error) {
                    if (
                        error.response?.status === 400 &&
                        Array.isArray(error.response?.data) &&
                        error.response.data.some((msg) =>
                            msg.toLowerCase().includes("receipt already exists")
                        )
                    ) {
                        setGeneralError(
                            "This receipt has already been created."
                        );
                    } else {
                        setGeneralError("Failed to create the receipt.");
                    }
                    return;
                }

                for (const product of receipt.products) {
                    try {
                        const productId = await getOrCreateProduct(
                            product.name
                        );
                        const receiptProductPayload = {
                            product_id: productId,
                            amount: product.amount || 1,
                            price: product.price || 0,
                            discount: product.discount || 0,
                            total_price: product.total_price || 0,
                            receipt: receiptId,
                        };

                        await axiosInstance.post(
                            "receipts/receipt-products/",
                            receiptProductPayload
                        );
                    } catch (err) {
                        try {
                            await axiosInstance.delete(
                                `receipts/${receiptId}/`
                            );
                        } catch (deleteErr) {
                            console.error(
                                "Failed to delete receipt after product error",
                                deleteErr
                            );
                        }
                        setGeneralError(
                            `Failed to create product "${product.name}". Receipt was deleted.`
                        );
                        return;
                    }
                }
                navigate(`/receipts/${receiptId}`);
            } else {
                setGeneralError("Missing supermarket or retail chain name.");
            }
        } catch (err) {
            console.error("Unexpected error during submission:", err);
            setGeneralError("An unexpected error occurred.");
        }
    };

    return (
        <div className="pb-16">
            <div className="p-4 max-w-md mx-auto space-y-6 bg-base-200 rounded-b-box">
                <h2 className="text-xl font-semibold">Confirm Receipt</h2>

                {generalError && (
                    <div className="text-error text-sm text-center">
                        {generalError}
                    </div>
                )}

                <div className="space-y-2 bg-base-100 p-4 rounded-box shadow">
                    <div>
                        <label className="label text-sm">Retail Chain</label>
                        <div className="text-base font-medium">
                            {receipt.supermarket?.retail_chain?.name ||
                                "Unknown"}
                        </div>
                    </div>

                    <div>
                        <label className="label text-sm">
                            Supermarket Name
                        </label>
                        <input
                            className={`input input-bordered w-full ${
                                errors.supermarketName ? "border-error" : ""
                            }`}
                            value={receipt.supermarket?.name || ""}
                            onChange={(e) => {
                                updateSupermarket("name", e.target.value);
                                setErrors((prev) => ({
                                    ...prev,
                                    supermarketName: null,
                                }));
                            }}
                        />
                        {errors.supermarketName && (
                            <p className="text-sm text-error mt-1">
                                {errors.supermarketName}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="label text-sm">Receipt Date</label>
                        <input
                            type="date"
                            className={`input input-bordered w-full ${
                                errors.receiptDate ? "border-error" : ""
                            }`}
                            value={receipt.receipt_date || ""}
                            onChange={(e) => {
                                updateGeneral("receipt_date", e.target.value);
                                setErrors((prev) => ({
                                    ...prev,
                                    receiptDate: null,
                                }));
                            }}
                        />
                        {errors.receiptDate && (
                            <p className="text-sm text-error mt-1">
                                {errors.receiptDate}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="label text-sm">Total</label>
                        <input
                            type="number"
                            step="0.01"
                            className={`input input-bordered w-full ${
                                errors.total ? "border-error" : ""
                            }`}
                            value={receipt.total || ""}
                            onChange={(e) => {
                                updateGeneral(
                                    "total",
                                    parseFloat(e.target.value)
                                );
                                setErrors((prev) => ({ ...prev, total: null }));
                            }}
                        />
                        {errors.total && (
                            <p className="text-sm text-error mt-1">
                                {errors.total}
                            </p>
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-2">Products</h3>
                    {receipt.products.map((product, i) => (
                        <div
                            key={i}
                            className="relative bg-base-100 p-3 rounded-box shadow space-y-2 mb-4"
                        >
                            <button
                                className="absolute top-2 right-2 text-error hover:text-red-700"
                                onClick={() => deleteProduct(i)}
                            >
                                <XCircleIcon className="h-6 w-6 text-error" />
                            </button>

                            <div>
                                <label className="label text-sm pt-4">
                                    Product Name
                                </label>
                                <input
                                    className={`input input-bordered w-full ${
                                        errors[`product_${i}`]?.name
                                            ? "border-error"
                                            : ""
                                    }`}
                                    value={product.name || ""}
                                    onChange={(e) => {
                                        updateProduct(
                                            i,
                                            "name",
                                            e.target.value
                                        );
                                        setErrors((prev) => ({
                                            ...prev,
                                            [`product_${i}`]: {
                                                ...prev[`product_${i}`],
                                                name: null,
                                            },
                                        }));
                                    }}
                                />
                                {errors[`product_${i}`]?.name && (
                                    <p className="text-sm text-error mt-1">
                                        {errors[`product_${i}`].name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="label text-sm">
                                    Category
                                </label>
                                <select
                                    className={`select select-bordered w-full ${
                                        errors[`product_${i}`]?.category
                                            ? "border-error"
                                            : ""
                                    }`}
                                    value={product.category || ""}
                                    onChange={(e) => {
                                        updateProduct(
                                            i,
                                            "category",
                                            e.target.value
                                        );
                                        setErrors((prev) => ({
                                            ...prev,
                                            [`product_${i}`]: {
                                                ...prev[`product_${i}`],
                                                category: null,
                                            },
                                        }));
                                    }}
                                >
                                    <option value="">Select category</option>
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                                {errors[`product_${i}`]?.category && (
                                    <p className="text-sm text-error mt-1">
                                        {errors[`product_${i}`].category}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="label text-sm">Amount</label>
                                <input
                                    type="number"
                                    className={`input input-bordered w-full ${
                                        errors[`product_${i}`]?.amount
                                            ? "border-error"
                                            : ""
                                    }`}
                                    value={product.amount}
                                    onChange={(e) => {
                                        updateProduct(
                                            i,
                                            "amount",
                                            parseInt(e.target.value)
                                        );
                                        setErrors((prev) => ({
                                            ...prev,
                                            [`product_${i}`]: {
                                                ...prev[`product_${i}`],
                                                amount: null,
                                            },
                                        }));
                                    }}
                                />
                                {errors[`product_${i}`]?.amount && (
                                    <p className="text-sm text-error mt-1">
                                        {errors[`product_${i}`].amount}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="label text-sm">Price</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className={`input input-bordered w-full ${
                                        errors[`product_${i}`]?.price
                                            ? "border-error"
                                            : ""
                                    }`}
                                    value={product.price}
                                    onChange={(e) => {
                                        updateProduct(
                                            i,
                                            "price",
                                            parseFloat(e.target.value)
                                        );
                                        setErrors((prev) => ({
                                            ...prev,
                                            [`product_${i}`]: {
                                                ...prev[`product_${i}`],
                                                price: null,
                                            },
                                        }));
                                    }}
                                />
                                {errors[`product_${i}`]?.price && (
                                    <p className="text-sm text-error mt-1">
                                        {errors[`product_${i}`].price}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="label text-sm">
                                    Discount
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="input input-bordered w-full"
                                    value={product.discount || 0}
                                    onChange={(e) =>
                                        updateProduct(
                                            i,
                                            "discount",
                                            parseFloat(e.target.value)
                                        )
                                    }
                                />
                            </div>

                            <div>
                                <label className="label text-sm">
                                    Total Price
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className={`input input-bordered w-full ${
                                        errors[`product_${i}`]?.total_price
                                            ? "border-error"
                                            : ""
                                    }`}
                                    value={product.total_price || ""}
                                    onChange={(e) => {
                                        updateProduct(
                                            i,
                                            "total_price",
                                            parseFloat(e.target.value)
                                        );
                                        setErrors((prev) => ({
                                            ...prev,
                                            [`product_${i}`]: {
                                                ...prev[`product_${i}`],
                                                total_price: null,
                                            },
                                        }));
                                    }}
                                />
                                {errors[`product_${i}`]?.total_price && (
                                    <p className="text-sm text-error mt-1">
                                        {errors[`product_${i}`].total_price}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}

                    <button
                        className="btn btn-outline w-full"
                        onClick={addProduct}
                    >
                        + Add Product
                    </button>
                </div>

                <div className="mt-6 space-y-4">
                    <label className="flex items-start gap-2 text-sm">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-primary mt-1"
                            checked={confirmed}
                            onChange={() => setConfirmed(!confirmed)}
                        />
                        <span>
                            I confirm that the above data is accurate and has
                            been validated.
                        </span>
                    </label>

                    <button
                        className="btn btn-primary w-full"
                        disabled={!confirmed}
                        onClick={handleSubmit}
                    >
                        Submit Receipt
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditReceiptPage;
