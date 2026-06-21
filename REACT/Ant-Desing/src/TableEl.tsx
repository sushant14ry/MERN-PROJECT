import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Skeleton, Spin, Table, Tag } from 'antd';
import React from 'react'

const TableEl = () => {
    const products = [
        {
            id: 1,
            name: "Wireless Mouse",
            category: "Electronics",
            price: 25.99,
            stock: 120,
            brand: "Logitech",
            rating: 4.5,
            isAvailable: true
        },
        {
            id: 2,
            name: "Running Shoes",
            category: "Footwear",
            price: 59.99,
            stock: 80,
            brand: "Nike",
            rating: 4.3,
            isAvailable: true
        },
        {
            id: 3,
            name: "Bluetooth Headphones",
            category: "Electronics",
            price: 89.99,
            stock: 45,
            brand: "Sony",
            rating: 4.7,
            isAvailable: true
        },
        {
            id: 4,
            name: "Backpack",
            category: "Accessories",
            price: 39.99,
            stock: 60,
            brand: "Wildcraft",
            rating: 4.2,
            isAvailable: true
        },
        {
            id: 5,
            name: "Smart Watch",
            category: "Electronics",
            price: 199.99,
            stock: 25,
            brand: "Apple",
            rating: 4.8,
            isAvailable: false
        }
        ];
  return (
    <div className='w-10/12 mx-auto py-16 space-y-12'>
        <Skeleton active/>
        <Spin size='large' />
        <Table 
            columns={[
                {
                    title:"Title",
                    key:"title",
                    dataIndex:"name"
                },
                {
                    title:"Category",
                    key:"category",
                    render:(item:any)=>(
                        <Tag color="linegreen">{item.category}</Tag>
                    )
                },
                {
                    title:"Price",
                    key:"price",
                    render:(item:any)=>(
                        <label>Rs. {item.price}</label>
                    )
                },
                {
                    title:"Stock",
                    key:"stock",
                    dataIndex:"stock"
                },
                {
                    title:"Brand",
                    key:"brand",
                    dataIndex:"brand"
                },
                {
                    title:"Actions",
                    key:"actions",
                    render:(item:any)=>(
                        <div>
                            <Button type='primary' onClick={()=>console.log(item)} icon={<EditOutlined />} />
                            <Button type='primary' danger icon={<DeleteOutlined />} />
                        </div>
                    )
                }

            ]}
            dataSource={products}
            pagination={false}
            rowKey={"id"}
            />
    </div>
  )
}

export default TableEl
