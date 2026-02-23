import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Product = sequelize.define(
    'Product',
    {
        name: { type: DataTypes.STRING, allowNull: false },
        price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        category: { type: DataTypes.STRING },
        images: {
            type: DataTypes.JSON,
            allowNull: true,
            defaultValue: null,
        },
    },
    { underscored: true }
);

export default Product;
