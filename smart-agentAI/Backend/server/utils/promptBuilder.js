export const buildPrompt = (userMessage, products) => {

    const productText = products.map(p => `
Name: ${p.name}
Brand: ${p.brand}
Category: ${p.category}
Price: ₹${p.price}
Rating: ${p.rating}
Specs: ${JSON.stringify(p.specifications)}
AI Tags: ${p.aiTags?.join(", ")}
`).join("\n");

    return `
You are an AI Shopping Assistant.

Your job:
- Recommend best products from database
- Compare products if needed
- Suggest based on budget and category
- Be short, clear, and helpful

USER QUESTION:
${userMessage}

AVAILABLE PRODUCTS:
${productText}

RULES:
- Only recommend from available products
- If nothing matches, say "No matching products found"
- Always explain WHY you recommend something
- Focus on best value for money
`;
};