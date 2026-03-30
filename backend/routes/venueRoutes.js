const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Venue = require('../models/Venue');

// Mock data for fallback
const mockVenues = [
    {
        _id: "507f1f77bcf86cd799439011",
        name: "Château de la Roche",
        location: "Versailles, FR",
        price: 1500,
        capacity: 250,
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800",
        description: "Un lieu prestigieux pour vos mariages et réceptions de gala."
    },
    {
        _id: "507f1f77bcf86cd799439012",
        name: "Le Loft Industriel",
        location: "Paris 11, FR",
        price: 800,
        capacity: 100,
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
        description: "Espace moderne et urbain pour soirées branchées et événements d'entreprise."
    },
    {
        _id: "507f1f77bcf86cd799439013",
        name: "Villa Bellevue",
        location: "Nice, FR",
        price: 1200,
        capacity: 50,
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800",
        description: "Une villa avec vue imprenable sur la mer pour des fêtes privées."
    }
];

// Helper to check if DB is connected
const isConnected = () => mongoose.connection.readyState === 1;

// @desc    Get all venues
// @route   GET /api/v1/venues
// @access  Public
router.get('/', async (req, res) => {
    try {
        if (!isConnected()) {
            return res.status(200).json({
                success: true,
                count: mockVenues.length,
                data: mockVenues,
                message: "Mode dégradé : Données mockées"
            });
        }
        const venues = await Venue.find();
        res.status(200).json({
            success: true,
            count: venues.length,
            data: venues
        });
    } catch (err) {
        res.status(400).json({ success: false });
    }
});

// @desc    Get single venue
// @route   GET /api/v1/venues/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        if (!isConnected()) {
            const venue = mockVenues.find(v => v._id === req.params.id);
            if (!venue) return res.status(404).json({ success: false });
            return res.status(200).json({ success: true, data: venue });
        }
        const venue = await Venue.findById(req.params.id);
        if (!venue) {
            return res.status(404).json({ success: false });
        }
        res.status(200).json({ success: true, data: venue });
    } catch (err) {
        res.status(400).json({ success: false });
    }
});

module.exports = router;
