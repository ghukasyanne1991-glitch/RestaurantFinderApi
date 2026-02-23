import Joi from 'joi';

export const createRestaurantSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),

    cuisineType: Joi.string()
        .valid(
            'Italian',
            'Chinese',
            'Japanese',
            'Indian',
            'Mexican',
            'American',
            'Armenian',
            'Other'
        )
        .required(),

    address: Joi.string().min(5).required(),

    latitude: Joi.number()
        .min(-90)
        .max(90)
        .required(),

    longitude: Joi.number()
        .min(-180)
        .max(180)
        .required(),

    priceRange: Joi.string()
        .pattern(/^\${1,4}$/)
        .optional(),
});

export const updateRestaurantSchema = createRestaurantSchema.fork(Object.keys(createRestaurantSchema.describe().keys), field => field.optional());
