import {

    addAddress,
    getMyAddresses,
    getAddressById,
    updateAddress,
    deleteAddress,
    setDefaultAddress

} from "../services/addressService.js";

// ==========================================
// Add Address
// ==========================================

export const createAddress = async (req, res) => {

    try {

        const address = await addAddress(

            req.user.id,

            req.body

        );

        res.status(201).json({

            success: true,

            message: "Address added successfully.",

            address

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get My Addresses
// ==========================================

export const getAddresses = async (req, res) => {

    try {

        const addresses = await getMyAddresses(req.user.id);

        res.status(200).json({

            success: true,

            total: addresses.length,

            addresses

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Address By ID
// ==========================================

export const getAddress = async (req, res) => {

    try {

        const address = await getAddressById(

            req.user.id,

            req.params.id

        );

        if (!address) {

            return res.status(404).json({

                success: false,

                message: "Address not found."

            });

        }

        res.status(200).json({

            success: true,

            address

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Update Address
// ==========================================

export const editAddress = async (req, res) => {

    try {

        const address = await updateAddress(

            req.user.id,

            req.params.id,

            req.body

        );

        if (!address) {

            return res.status(404).json({

                success: false,

                message: "Address not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Address updated successfully.",

            address

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Delete Address
// ==========================================

export const removeAddress = async (req, res) => {

    try {

        const address = await deleteAddress(

            req.user.id,

            req.params.id

        );

        if (!address) {

            return res.status(404).json({

                success: false,

                message: "Address not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Address deleted successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Set Default Address
// ==========================================

export const makeDefaultAddress = async (req, res) => {

    try {

        const address = await setDefaultAddress(

            req.user.id,

            req.params.id

        );

        if (!address) {

            return res.status(404).json({

                success: false,

                message: "Address not found."

            });

        }

        res.status(200).json({

            success: true,

            message: "Default address updated successfully.",

            address

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};