export default  (err, req, res, next) => {
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
            success: false,
            error: 'File too large',
        });
    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({
            success: false,
            error: 'Unexpected file field',
        });
    }

    if (
        err.message ===
        'Only image files are allowed (jpeg, jpg, png, gif, webp)'
    ) {
        return res.status(400).json({
            success: false,
            error: err.message,
        });
    }

    res.status(500).json({
        success: false,
        error: err.message || 'Server error',
    });
};
