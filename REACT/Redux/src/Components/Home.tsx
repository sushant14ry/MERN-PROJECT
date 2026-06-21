import { ArrowRightOutlined } from '@ant-design/icons'
import { Button, Card, Form, Input, InputNumber } from 'antd'
import { useStudent } from '../zustand'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const {setStudent} = useStudent((state)=>state)
  const navigate = useNavigate()

  const handleStudent = (values:any) =>{
      values.id = Date.now()
      setStudent(values)
      navigate("/student")
  }
  return (
    <div className='bg-gray-200 flex items-center justify-center h-screen '>
      <Card className='w-1/2' hoverable title={<h1 className='text-xl'>Add New Student</h1>}>
          <Form layout='vertical' onFinish={handleStudent}>
            <Form.Item name="fullname" label="Student Name" rules={[{required:true}]}>
              <Input size='large' placeholder='Enter Student Name' />
            </Form.Item>

            <Form.Item name="email" label="Email" rules={[{required:true,type:"email"}]}>
              <Input size='large' placeholder='Enter Student Email' />
            </Form.Item>

            <Form.Item name="mobile" label="Mobile" rules={[{required:true,type:"number"}]}>
              <InputNumber size='large' placeholder='Enter Mobile Number' className="!w-full" />
            </Form.Item>

            <Form.Item name="address" label="Address" rules={[{required:true}]}>
              <Input.TextArea rows={5} size='large' placeholder='Your Address goes here....' />
            </Form.Item>

            <Button size='large' htmlType='submit' type='primary' danger icon={<ArrowRightOutlined />}>Add Now</Button>
          </Form>
      </Card>
    </div>
  )
}

export default Home
