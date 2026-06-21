const AuthAPiDoc = {
    "/auth/singup":{
        post:{
            summary:"Register a New User",
            requestBody:{
                required:true,
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                fullname:{type:"string"},
                                email:{type:"string"},
                                mobile:{type:"number"},
                                password:{type:"string"}
                            }
                        }
                    }
                }
            },
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"SingUp Successfully"
                                    }
                                }
                            }
                        }
                    }
                },
                500:{
                    description:"Error",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                    }
                                }
                            }
                        }
                    }
                }
                
            }
        }
    },

    "/auth/login":{
        post:{
            summary:"SingIn A User",
            requestBody:{
                required:true,
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                email:{type:"string"},
                                password:{type:"string"}
                            }
                        }
                    }
                }
            },
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"Login Successfully",
                                        accessToken:{type:"string", example:"Valid for 10 minute http only mode"},
                                        refreshToken:{type:"string", example:"Valid for 7 days http only mode"}
                                    }
                                }
                            }
                        }
                    }
                },
                404:{
                    description:"Not Found",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"User Not Found"
                                    }
                                }
                            }
                        }
                    }
                },
                500:{
                    description:"Error",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                    }
                                }
                            }
                        }
                    }
                }
                
            }
        }
    },
    
    "/auth/logout":{
        post:{
            summary:"LogOut A User",
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"Logout Successfully",
                                        accessToken:{type:"string", example:"Auto Remove from Cookie"},
                                        refreshToken:{type:"string", example:"Auto Remove from Cookie"}
                                    }
                                }
                            }
                        }
                    }
                },
                500:{
                    description:"Error",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                    }
                                }
                            }
                        }
                    }
                }
                
            }
        }
    },

    "/auth/refresh-token":{
        get:{
            summary:"Getting New Access and Refreshed Token",
            requestBody:{
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                accessToken:{type:"string", example:"Sent from http only cookie"},
                            }
                        }
                    }
                }
            },
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"Token Refreshed",
                                        accessToken:{type:"string", example:"Valid for 10 minute http only mode"},
                                        refreshToken:{type:"string", example:"Valid for 7 days http only mode"}
                                    }
                                }
                            }
                        }
                    }
                },
                404:{
                    description:"Not Found",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"User Not Found"
                                    }
                                }
                            }
                        }
                    }
                },
                500:{
                    description:"Error",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                    }
                                }
                            }
                        }
                    }
                }
                
            }
        }
    },
    
     "/auth/session":{
        get:{
            summary:"Getting user info from Token",
            requestBody:{
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                accessToken:{type:"string", example:"Sent Automatically from http only cookie"},
                            }
                        }
                    }
                }
            },
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                   id:{type:"string"},
                                   fullname:{type:"string"},
                                   email:{type:"string"},
                                   mobile:{type:"number"},
                                   password:{type:"string"}
                                }
                            }
                        }
                    }
                },
                404:{
                    description:"Not Found",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"User Not Found"
                                    }
                                }
                            }
                        }
                    }
                },
                500:{
                    description:"Error",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                    }
                                }
                            }
                        }
                    }
                }
                
            }
        }
    },

     "/auth/profile-picture":{
        get:{
            summary:"Update Image URL",
            requestBody:{
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                accessToken:{type:"string", example:"Sent Automatically from http only cookie"},
                                image:{type:"string", example:"your Image public URL"},
                            }
                        }
                    }
                }
            },
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    image:{type:"string", example:"Invalid Session"}
                                }
                            }
                        }
                    }
                },
                404:{
                    description:"Not Found",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                        example:"User Not Found"
                                    }
                                }
                            }
                        }
                    }
                },
                500:{
                    description:"Error",
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{
                                        type:"string",
                                    }
                                }
                            }
                        }
                    }
                }
                
            }
        }
    },
    
}

export default AuthAPiDoc