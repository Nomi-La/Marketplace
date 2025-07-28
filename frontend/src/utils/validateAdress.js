import axios from "axios";

// Generate word combinations from location words
function generateCombinations(words) {
    const combinations = [];
    for (let i = words.length; i > 0; i--) {
        for (let j = 0; j <= words.length - i; j++) {
            combinations.push(words.slice(j, j + i).join(" "));
        }
    }
    return combinations;
}

// Query Nominatim with a full query string
async function queryNominatim(query) {
    const url = "https://nominatim.openstreetmap.org/search";
    const params = {
        q: query,
        format: "json",
        addressdetails: 1,
        limit: 1,
        countrycodes: "ch", // Switzerland
    };

    try {
        const response = await axios.get(url, {
            params,
            headers: {
                "User-Agent":
                    "receipt-marketplace-app/1.0 (receipt.marketplace@gmail.com)",
            },
        });

        const data = response.data;
        if (data.length === 0) return null;

        const result = data[0];
        const address = result.address || {};

        return {
            queryUsed: query,
            lat: result.lat,
            lon: result.lon,
            street: address.road || "",
            houseNumber: address.house_number || "",
            zipcode: address.postcode || "",
            city: address.city || address.town || address.village || "",
        };
    } catch (error) {
        console.error("Nominatim error:", error);
        return null;
    }
}

// Validate address using brand + name combination
export async function validateSupermarketAddress(
    retailChainName,
    supermarketName
) {
    const locationWords = supermarketName.trim().split(/\s+/);
    const combinations = generateCombinations(locationWords);

    for (let combo of combinations) {
        const query = `${retailChainName} ${combo}`;
        const result = await queryNominatim(query);
        if (result) return result;
    }

    return { error: "No matching address found" };
}
