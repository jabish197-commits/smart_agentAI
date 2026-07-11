import Coupon from "../models/Coupon.js";
import { validateCoupon } from "../services/couponService.js";

// Create Coupon
export const createCoupon = async (req, res) => {

    try {

        const coupon = await Coupon.create(req.body);

        res.status(201).json({

            success: true,

            coupon

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Get All Coupons
export const getCoupons = async (req, res) => {

    try {

        const coupons = await Coupon.find().sort({

            createdAt: -1

        });

        res.json({

            success: true,

            totalCoupons: coupons.length,

            coupons

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Apply Coupon
export const applyCoupon = async (req, res) => {

    try {

        const {

            code,

            amount

        } = req.body;

        const result = await validateCoupon(

            code,

            req.user.id,

            amount

        );

        res.json({

            success: true,

            discount: result.discount,

            finalAmount: result.finalAmount,

            coupon: result.coupon.code

        });

    } catch (error) {

        res.status(400).json({

            success: false,

            message: error.message

        });

    }

};

// Delete Coupon
export const deleteCoupon = async (req, res) => {

    try {

        await Coupon.findByIdAndDelete(

            req.params.id

        );

        res.json({

            success: true,

            message: "Coupon deleted."

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};