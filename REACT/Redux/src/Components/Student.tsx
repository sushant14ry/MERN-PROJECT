import { useStudent } from '../zustand'
import { Table } from 'antd'

const Student = () => {
  const {students} = useStudent((state)=>state)

  const columns = [
    {
      title: "fullname",
      dataIndex: 'fullname',
      key: 'fullname'
    },
    {
      title: "email",
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: "mobile",
      dataIndex: 'mobile',
      key: 'mobile'
    },
    {
      title: "address",
      dataIndex: 'address',
      key: 'address'
    },
  ]

  return (
    <div className='py-16 w-7/12 mx-auto'>
      <Table
          columns={columns}
          dataSource={students}
      />
    </div>
  )
}

export default Student
