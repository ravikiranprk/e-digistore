const dellLaptops = [
    {
        brandName: "",
        productName: "",
        images: [

        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const hpLaptops = [
    {
        brandName: "",
        productName: "",
        images: [
        
        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const lenovoLaptops = [
    {
        brandName: "",
        productName: "",
        images: [
        
        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const appleLaptops = [
    {
        brandName: "",
        productName: "",
        images: [

        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const gamingLaptops = [
    {
        brandName: "",
        productName: "",
        image: "",
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const laptops = [
    ...dellLaptops, 
    ...hpLaptops, 
    ...lenovoLaptops, 
    ...appleLaptops,
    ...gamingLaptops,
];

const androidMobiles = [
    {
        brandName: "",
        productName: "",
        images: [

        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const iOSMobiles = [
    {
        brandName: "",
        productName: "",
        images: [

        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const mobiles = [...androidMobiles, ...iOSMobiles];

const mobileAccessories = [
    {
        brandName: "",
        productName: "",
        images: [

        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]
const laptopAccessories = [
    {
        brandName: "",
        productName: "",
        images: [

        ],
        imageAltText: "",
        price: "MRP ₹ 49,999 (inclusive of all taxes)",
    },
]


const electronics = [
    ...laptops, 
    ...mobiles, 
    ...mobileAccessories, 
    ...laptopAccessories,
];


export {
    electronics,
    laptops,
    mobiles,
    mobileAccessories,
    laptopAccessories,
}