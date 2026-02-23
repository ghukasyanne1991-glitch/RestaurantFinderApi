export default (schema, property='body') => (req, res, next) => {
    const { error, value } = schema.validate(req[property], { abortEarly:false, convert:true, stripUnknown:true });
    if (error) return res.status(400).json({ success:false, error:'Validation error', details:error.details.map(d=>d.message) });
    req[property] = value;
    next();
};
