import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Restaurant = sequelize.define(
    'Restaurant',
    {
        name: { type: DataTypes.STRING, allowNull: false },
        cuisineType: { type: DataTypes.STRING, allowNull: false },
        address: { type: DataTypes.STRING, allowNull: false },
        latitude: { type: DataTypes.FLOAT, allowNull: false },
        longitude: { type: DataTypes.FLOAT, allowNull: false },
        priceRange: { type: DataTypes.STRING },
        coverImage: {
            type: DataTypes.STRING(500),
            allowNull: true,
            defaultValue: null,
        },
    },
    { underscored: true }
);

export default Restaurant;
