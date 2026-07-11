import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Review from "../models/Review.js";
import {

    getDashboardStatistics,

    getMonthlySales,

    getBestSellingProducts,

    getLowStockProducts

} from "./dashboardService.js";
import {

    getCategoryAnalytics,

    getRevenueAnalytics

} from "./analyticsService.js";
import { askGemini } from "./geminiService.js";

// ==========================================
// AI Dashboard Overview
// ==========================================

export const getAIDashboardOverview = async () => {

    const statistics = await getDashboardStatistics();

    const monthlySales = await getMonthlySales();

    const revenueAnalytics = await getRevenueAnalytics();

    const categoryAnalytics = await getCategoryAnalytics();

    const bestSellingProducts = await getBestSellingProducts();

    const lowStockProducts = await getLowStockProducts();

    const topRatedProducts = await Product.find()

        .sort({

            rating: -1,

            totalReviews: -1

        })

        .limit(10);

    const recentReviews = await Review.find()

        .populate("product", "name brand category")

        .populate("user", "name email")

        .sort({

            createdAt: -1

        })

        .limit(10);

    const orderStatusAnalytics = await Order.aggregate([

        {

            $group: {

                _id: "$orderStatus",

                totalOrders: {

                    $sum: 1

                }

            }

        },

        {

            $sort: {

                totalOrders: -1

            }

        }

    ]);

    const dashboardData = {

        statistics,

        monthlySales,

        revenueAnalytics,

        categoryAnalytics,

        orderStatusAnalytics,

        bestSellingProducts: bestSellingProducts.map(product => ({

            name: product.name,

            brand: product.brand,

            category: product.category,

            price: product.price,

            rating: product.rating,

            totalReviews: product.totalReviews,

            stock: product.stock

        })),

        topRatedProducts: topRatedProducts.map(product => ({

            name: product.name,

            brand: product.brand,

            category: product.category,

            price: product.price,

            rating: product.rating,

            totalReviews: product.totalReviews,

            stock: product.stock

        })),

        lowStockProducts: lowStockProducts.slice(0, 10).map(product => ({

            name: product.name,

            brand: product.brand,

            category: product.category,

            stock: product.stock

        })),

        recentReviews: recentReviews.map(review => ({

            rating: review.rating,

            comment: review.comment,

            product: review.product?.name

        }))

    };

    const prompt = `
You are an AI business analyst for a shopping application admin dashboard.

Analyze this dashboard data:

${JSON.stringify(dashboardData, null, 2)}

Return only valid JSON with this exact shape:
{
  "summary": "short dashboard summary",
  "growthInsights": ["insight"],
  "riskAlerts": ["alert"],
  "inventoryActions": ["action"],
  "customerInsights": ["insight"],
  "recommendedActions": ["action"]
}
`;

    const aiResponse = await askGemini(prompt);

    let insights;

    try {

        insights = JSON.parse(

            aiResponse

                .replace(/```json/g, "")

                .replace(/```/g, "")

                .trim()

        );

    }

    catch (error) {

        insights = {

            summary: aiResponse,

            growthInsights: [],

            riskAlerts: [],

            inventoryActions: [],

            customerInsights: [],

            recommendedActions: []

        };

    }

    return {

        ...dashboardData,

        insights

    };

};
