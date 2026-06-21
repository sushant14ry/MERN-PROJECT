import { AccountBookOutlined, AppstoreAddOutlined, CarryOutOutlined, DashboardOutlined, HomeOutlined, MenuOutlined, OrderedListOutlined, UserOutlined } from "@ant-design/icons"
import { Button, Card, Layout, Menu } from "antd"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const {Sider,Content,Header} = Layout

const menus = [
    {
        label: "Dashboard",
        key:"dashboard",
        icon: <DashboardOutlined />
    },
    {
        label: "Products",
        key:"products",
        icon: <CarryOutOutlined />
    },
    {
        label: "Orders",
        key:"orders",
        icon: <OrderedListOutlined />
    },
     {
        label: "Customers",
        key:"customers",
        icon: <UserOutlined />
    },
    {
        label: "Categories",
        key:"categories",
        icon: <AppstoreAddOutlined />
    },
    {
        label: "Settings",
        key:"settings",
        icon: <DashboardOutlined />,
        children: [
            {
                icon:<HomeOutlined />,
                label:"Home",
                key:"home"
            },
            {
                icon:<AccountBookOutlined />,
                label:"About",
                key:"about",
                children:[
                    {
                        icon:<UserOutlined />,
                        label:"Team",
                        key:"team"
                    }
                ]
            },
            
        ]
    },

]

const AdminLayout = () => {
    const [open,setopen] = useState(false)
    const navigate = useNavigate()
    
    const ClickHandler = (menu:any)=>{
       navigate(menu.key)
    }
  return (
    <Layout className="h-screen">
        <Sider className="h-full" collapsed={open} collapsible onCollapse={()=>setopen(!open)} >
            <Menu items={menus} 
                className="h-full" 
                mode="inline" 
                defaultSelectedKeys={["dashboard"]} 
                onClick={ClickHandler}
            />
        </Sider>
        <Layout>
            <Header >
                <div className="flex items-center justify-between h-full">
                    <h1 className="text-xl font-bold text-white">NexShop Online</h1>
                    <Button icon={<MenuOutlined />} onClick={()=>setopen(!open)} />
                </div>
            </Header>
            <Content className="p-12">
            <div className="grid lg:grid-cols-4 gap-4" >
                    {
                    Array(12).fill(0).map((item,index)=>(
                        <Card key={index} hoverable>
                            <Card.Meta title="Dummy Text" description="Hello I am Complete Beginner in this Development Fields" />
                        </Card>
                    ))
                }
            </div>
            </Content>
       </Layout>
    </Layout>
  )
}

export default AdminLayout
