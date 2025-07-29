// utils/getOrCreateSupermarket.js
import axiosInstance from "../axiosRequest/axiosInstance";

export async function getOrCreateSupermarket(supermarket) {
    const { name, retail_chain, address_create } = supermarket;
    const { street, city } = address_create;

    const queryParams = new URLSearchParams();
    queryParams.append("name", name);
    // queryParams.append("address", city);
    // queryParams.append("address", street);

    try {
        // 1. Try to GET existing supermarket
        const getResponse = await axiosInstance.get(
            `supermarkets/?${queryParams.toString()}`
        );
        const { results } = getResponse.data;

        if (results.length > 0) {
            return results[0].id;
        }

        // 2. If not found, create new one
        const postResponse = await axiosInstance.post(
            "supermarkets/",
            supermarket
        );
        return postResponse.data.id;
    } catch (error) {
        console.error("getOrCreateSupermarket error:", error);
        throw error;
    }
}
