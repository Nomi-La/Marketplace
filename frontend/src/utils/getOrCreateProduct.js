// utils/getOrCreateProduct.js
import axiosInstance from "../axiosRequest/axiosInstance";

export async function getOrCreateProduct(productName, productCategory) {
    const params = new URLSearchParams({
        name: productName,
    });

    try {
        const getResponse = await axiosInstance.get(
            `products/?${params.toString()}`
        );
        const { results } = getResponse.data;
        console.log(getResponse);

        if (results.length > 0) {
            return results[0].id;
        }

        // Not found: create it
        const postResponse = await axiosInstance.post("products/", {
            name: productName,
            category: productCategory,
        });
        return postResponse.data.id;
    } catch (error) {
        console.error(`getOrCreateProduct failed for "${productName}":`, error);
        throw error;
    }
}
