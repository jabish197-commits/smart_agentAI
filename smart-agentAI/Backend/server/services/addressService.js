import Address from "../models/Address.js";

// ==========================================
// Add Address
// ==========================================

export const addAddress = async (userId, data) => {

    if (data.isDefault) {

        await Address.updateMany(

            { user: userId },

            { isDefault: false }

        );

    }

    const address = await Address.create({

        ...data,

        user: userId

    });

    return address;

};

// ==========================================
// Get My Addresses
// ==========================================

export const getMyAddresses = async (userId) => {

    return await Address.find({

        user: userId

    }).sort({

        isDefault: -1,

        createdAt: -1

    });

};

// ==========================================
// Get Address By ID
// ==========================================

export const getAddressById = async (userId, id) => {

    return await Address.findOne({

        _id: id,

        user: userId

    });

};

// ==========================================
// Update Address
// ==========================================

export const updateAddress = async (

    userId,

    id,

    data

) => {

    if (data.isDefault) {

        await Address.updateMany(

            { user: userId },

            { isDefault: false }

        );

    }

    return await Address.findOneAndUpdate(

        {

            _id: id,

            user: userId

        },

        data,

        {

            new: true,

            runValidators: true

        }

    );

};

// ==========================================
// Delete Address
// ==========================================

export const deleteAddress = async (

    userId,

    id

) => {

    return await Address.findOneAndDelete({

        _id: id,

        user: userId

    });

};

// ==========================================
// Set Default Address
// ==========================================

export const setDefaultAddress = async (

    userId,

    id

) => {

    await Address.updateMany(

        {

            user: userId

        },

        {

            isDefault: false

        }

    );

    return await Address.findOneAndUpdate(

        {

            _id: id,

            user: userId

        },

        {

            isDefault: true

        },

        {

            new: true

        }

    );

};