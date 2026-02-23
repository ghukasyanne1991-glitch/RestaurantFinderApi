import Joi from'joi';

export const createProductSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),

    price: Joi.number()
        .precision(2)
        .positive()
        .required(),

    category: Joi.string()
        .valid(
            'Pizza',
            'Burger',
            'Drinks',
            'Dessert',
            'Salad',
            'Main Course',
            'Other'
        )
        .optional(),
});

export const updateProductSchema = createProductSchema.fork(Object.keys(createProductSchema.describe().keys), field=>field.optional());
