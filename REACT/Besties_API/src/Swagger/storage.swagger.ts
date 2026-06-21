const StorageApiDocs ={
    "/storage/download":{
        post:{
            summary:"Generate Signed url for download",
            requestBody:{
                required:true,
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                path:{type:"string", example:"folder/file.txt"}
                            }
                        }
                    }
                }
            },
            responses:{
                200:{
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{type:"string"},
                                    signedUrl:{type:"string"}
                                }
                            }
                        }
                    }
                },
                401:{
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{type:"string"}
                                }
                            }
                        }
                    }
                },
                500:{
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{type:"string"}
                                }
                            }
                        }
                    }
                },
            }
        }
    },

    "/storage/upload":{
        post:{
            summary:"Generate Signed url for Upload",
            requestBody:{
                required:true,
                content:{
                    "application/json":{
                        schema:{
                            type:"object",
                            properties:{
                                path:{type:"string", example:"folder/file.txt"},
                                type:{type:"string", example:"image/png"},
                                status:{type:"string", example:"private || public-read"}
                            }
                        }
                    }
                }
            },
            responses:{
                200:{
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                   url: {type:"string", example:"signed url valid for 60"}
                                }
                            }
                        }
                    }
                },
                401:{
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{type:"string", example:"Invalid Token"}
                                }
                            }
                        }
                    }
                },
                500:{
                    content:{
                        "application/json":{
                            schema:{
                                type:"object",
                                properties:{
                                    message:{type:"string"}
                                }
                            }
                        }
                    }
                },
            }
        }
    }

}

export default StorageApiDocs