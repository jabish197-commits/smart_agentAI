import Coupon from "../models/Coupon.js";

export const validateCoupon = async (
    code,
    userId,
    amount
) => {

    const coupon = await Coupon.findOne({
        code: code.toUpperCase()
    });

    if (!coupon)
        throw new Error("Coupon not found.");

    if (!coupon.isActive)
        throw new Error("Coupon is inactive.");

    if (new Date() > coupon.expiryDate)
        throw new Error("Coupon expired.");

    if (amount < coupon.minimumAmount)
        throw new Error(
            `Minimum purchase ₹${coupon.minimumAmount}`
        );

    if (coupon.usedCount >= coupon.usageLimit)
        throw new Error("Coupon usage limit exceeded.");

    if (
        coupon.usersUsed.some(
            id => id.toString() === userId.toString()
        )
    )
        throw new Error(
            "Coupon already used."
        );

    let discount = 0;

    if (coupon.discountType === "Flat") {

        discount = coupon.discountValue;

    } else {

        discount =
            (amount * coupon.discountValue) / 100;

        if (
            coupon.maximumDiscount > 0 &&
            discount > coupon.maximumDiscount
        ) {

            discount = coupon.maximumDiscount;

        }

    }

    return {

        coupon,

        discount,

        finalAmount: amount - discount

    };

};