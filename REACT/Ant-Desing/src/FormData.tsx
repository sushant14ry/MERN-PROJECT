import { Button, Checkbox, Drawer, Form, Input, InputNumber, Modal, Select } from "antd"
import { useState } from "react"

import 'animate.css';
import { ArrowRightOutlined, EyeOutlined, MenuFoldOutlined } from "@ant-design/icons";

const FormData = () => {
    const [singupForm] = Form.useForm();
    const [open,setopen] = useState(false)
    const [loading,setloading] = useState(false)

    const singup = (value:any) =>{
        setloading(true)
        console.log(value)

        setTimeout(() => {
            setloading(false)
            singupForm.setFieldsValue({
                address:"Noida"
            })

        }, 5000);


    }


  return (
    <div className="p-16">
        <Button onClick={()=>setopen(true)} size="large" type="primary" danger>Open Modal</Button>
        <Modal 
            title="Register Now"
            onOk={()=>alert('Ok')}
            onCancel={()=>setopen(false)}
            width="50%"
            centered
            maskClosable={false}
        >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit architecto et vero, voluptatum reprehenderit eius harum dicta, molestiae aperiam itaque minima animi maiores repudiandae repellat exercitationem quia enim autem cum.
        </Modal>
        <Drawer open={open} 
            onClose={()=>setopen(false)}
            maskClosable={false}
            title="Register Now"
            size={"70%"}
        >
            <Form layout="vertical" onFinish={singup} form={singupForm} initialValues={{
                fullname: 'Sushant',
                gender:"Male"
            }}>
                <div className="grid grid-cols-2 gap-4">
                    <Form.Item 
                        name="fullname"
                        label="Full Name"
                        rules={[{
                            required:true
                        }]}
                    >
                        <Input 
                            size="large" 
                            placeholder="Enter Your Name Here"
                        />
                    </Form.Item>
                    
                    <Form.Item 
                        name="email"
                        label="Email"
                        rules={[{
                            required:true
                        }]}
                    >
                        <Input 
                            size="large" 
                            placeholder="Enter Your Email"
                        />
                    </Form.Item>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Form.Item 
                        name="password"
                        label="Password"
                        rules={[{
                            required:true,
                            min:6,
                            max:10
                        }]}
                    >
                        <Input.Password size="large" placeholder="******"  />
                    </Form.Item>

                    <Form.Item 
                        name="gender" 
                        label="Gender"
                        rules={[{
                            required:true
                        }]}
                        >
                        <Select size="large" placeholder="Select Your Gender">
                          <Select.Option value="male">Male</Select.Option>
                          <Select.Option value="female">Female</Select.Option>
                          <Select.Option value="other">Other</Select.Option>
                        </Select>
                    </Form.Item>

                </div>
                <Form.Item 
                    name="address" 
                    label="Address" 
                    rules={[{required:true}]}>
                    <Input.TextArea placeholder="Address" rows={5} size="large" />
                </Form.Item>

                <div className="grid grid-cols-2 gap-4">
                    <Form.Item name="languages" label="Languages" rules={[{required:true}]}>
                        <Select placeholder="Choose Language" size="large" mode="multiple">
                            <Select.Option value="english">English</Select.Option>
                            <Select.Option value="hindi">Hindi</Select.Option>
                            <Select.Option value="urdu">Urdu</Select.Option>
                        </Select>
                    </Form.Item>

                    <Form.Item name="number" label="Number" rules={[{required:true}]}>
                        <InputNumber size="large" placeholder="Enter Your Age" className="w-full" />
                    </Form.Item>
                </div>

                <Form.Item name="accept" valuePropName="checked">
                    <Checkbox>I Accept </Checkbox>
                </Form.Item>

                <Form.Item >
                    <Button
                        size="large" 
                        type="primary"
                        htmlType="submit" 
                        loading={loading}
                        danger>Register Now</Button>
                </Form.Item>
            </Form>

        </Drawer>
    </div>
  )
}

export default FormData
