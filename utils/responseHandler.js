class ResponseHandler {
  static success(res, data, message = 'Success') {
    return res.status(200).json({
      success: true,
      message,
      data
    });
  }

  static created(res, data, message = 'Created successfully') {
    return res.status(201).json({
      success: true,
      message,
      data
    });
  }

  static badRequest(res, message = 'Bad request', errors = null) {
    return res.status(400).json({
      success: false,
    //   message,
    //   ...(errors && { errors })
    // });
     message: Object.values(error.errors)
        .map(err => err.message)
        .join(', ')
    });
  }

  static notFound(res, message = 'Resource not found') {
    return res.status(404).json({
      success: false,
      message
    });
  }

  static conflict(res, message = 'Conflict', data = null) {
    return res.status(409).json({
      success: false,
      message,
      ...(data && { data })
    });
  }

  static serverError(res, message = 'Internal server error') {
    return res.status(500).json({
      success: false,
      message: error.message || message
    });
  }

  static unauthorized(res, message = 'Unauthorized') {
    return res.status(401).json({
      success: false,
      message
    });
  }

  static forbidden(res, message = 'Forbidden') {
    return res.status(403).json({
      success: false,
      message
    });
  }
}

module.exports = ResponseHandler;