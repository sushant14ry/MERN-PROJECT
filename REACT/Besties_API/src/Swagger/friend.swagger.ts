const FriendApiDocs = {
    "/friend":{
        post: {
            summary:"Send Friend Request",
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                friend: { type: "string",example:"Your Friend ID" },
                            },
                        },
                    },
                },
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
                                        example:"Friend Request Sent Successfully"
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
        },

        get: {
            summary:"Fetch Your Friends",
            description:"AuthToken Required !",
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                                type:"array",
                                items:{
                                    friend:{
                                        type:"object",
                                        properties:{
                                           fullname: {type:"string"},
                                           email: {type:"string"},
                                           mobil: {type:"number"},
                                           image: {type:"string"},
                                        }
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
        },
    },

    "/friend/{id}":{
        put: {
            summary:"Accept or Reject Friend Request",
            description:"AuthToken Required !",
            parameters:[
                {
                    in:"path",
                    name:"id",
                    required:true,
                    schema:{
                        type:"string"
                    }
                }
            ],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                satus:{
                                    type:"string",
                                    example:"Accepted || Rejected"
                                }
                            },
                        },
                    },
                },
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
                                        example:"Friend Status updated"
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
        },

        delete: {
            summary:"Unfollow or Reject Friend Request",
            description:"AuthToken Required !",
            parameters:[
                {
                    in:"path",
                    name:"id",
                    required:true,
                    schema:{
                        type:"string"
                    }
                }
            ],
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
                                        example:"Friend deleted"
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
        },
    },

    "/friend/suggesion":{
        get: {
            summary:"Get Friend Suggestion",
            description:"AuthToken Required !",
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                               type:"array",
                               items:{
                                   friend:{
                                       type:"object",
                                       properties:{
                                          fullname: {type:"string"},
                                          email: {type:"string"},
                                          mobil: {type:"number"},
                                          image: {type:"string"},
                                       }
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
        },
    },

    "/friend/request":{
        get: {
            summary:"Get Fetch Friend Request Received",
            description:"AuthToken Required !",
            responses:{
                200:{
                    description:"Success",
                    content:{
                        "application/json":{
                            schema:{
                               type:"array",
                               items:{
                                   friend:{
                                       type:"object",
                                       properties:{
                                          fullname: {type:"string"},
                                          email: {type:"string"},
                                          mobil: {type:"number"},
                                          image: {type:"string"},
                                       }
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
        },
    }
    

}

export default FriendApiDocs