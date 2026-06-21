import "remixicon/fonts/remixicon.css";
import "animate.css";
import Button from "./Components/Button.jsx";
import Card from "./Components/Card.jsx";
import Drawer from "./Components/Drawer.jsx";
import { useState } from "react";
import Modal from "./Components/Modal.jsx";
import Form from "./Components/Form.jsx";
import Input from "./Components/Input.jsx";

function App() {
  const [open, setopen] = useState(false);

  const singUp = (val) => {
    console.log(val);
  };
  return (
    <div>
      {/* Button Section */}
      {/* <div>
        <Button type="primary" onClick={() => alert("hi")}>
          Register Now
        </Button>
        <Button type="secondary" icon="drag-move-line">
          Register Now
        </Button>
        <Button type="danger">Register Now</Button>
        <Button type="dark">Register Now</Button>
        <Button type="warning">Register Now</Button>
        <Button type="success">Register Now</Button>
        <Button type="info">Register Now</Button>
        <Button icon="login-circle-line">Login</Button>
      </div> */}

      {/* Card section  */}
      {/* <div className="p-16 space-x-8 grid grid-cols-2">
        <Card
          title="Dashboard"
          footer={
            <Button type="info" onClick={() => alert()}>
              Edit
            </Button>
          }
        >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi, sequi
          nulla saepe repudiandae nesciunt sed velit consectetur cupiditate
          blanditiis placeat distinctio explicabo impedit dolores totam
          dignissimos maxime maiores dolore ratione.
        </Card>
        <Card
          title="BlanceSheet"
          footer={<Button type="warning">buy Now</Button>}
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quia magnam
          veniam culpa architecto nobis optio sint. Rem quod quibusdam eveniet
          consequatur rerum mollitia omnis, laborum deserunt minima ipsum ullam
          facere.
        </Card>
      </div> */}

      {/* Drawer Section  */}
      {/* <div className="p-16">
        <Button type="primary" icon="menu-line" onClick={() => setopen(!open)}>
          Toogle
        </Button>
        <Drawer open={open} close={() => setopen(false)} title="Sign In" />

        <div className="space-y-8 mt-4 z-10">
          <Card>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex eaque
            quia ea saepe suscipit, ipsum similique esse praesentium obcaecati,
            dicta eius, repellat dolor tempora? Possimus asperiores illo
            voluptate repellendus veritatis?
          </Card>
          <Button type="warning" icon="logout-circle-r-line">
            Logout
          </Button>
        </div>
      </div> */}

      {/* Modal Section  */}
      {/* <div>
        <Button type="primary" onClick={() => setopen(!open)}>
          Toogle
        </Button>
        <Modal
          open={open}
          close={() => setopen(false)}
          title="Terms & Condition"
        />
      </div> */}

      {/* // Form Handling */}
      {/* <div className="p-16">
        <Form onValue={(val) => alert(val)}>
          <div className="flex flex-col gap-5 w-[400px]">
            <Input type="text" name="username" placeholder="username" />
            <Input type="password" name="password" placeholder="password" />
            <Button>Submit</Button>
          </div>
        </Form>
      </div> */}

      <div className="bg-gray-300 flex items-center justify-center h-screen">
        <div className="w-6/12">
          <Card title="Register Now">
            <Form onValue={singUp}>
              <div className="space-y-4 mt-4">
                <Input type="text" name="First Name" placeholder="First Name" />
                <Input type="text" name="Last Name" placeholder="Last Name" />
                <Input type="email" name="email" placeholder="Email" />
                <Input type="password" name="Password" placeholder="Password" />
                <Button type="danger" icon="arrow-right-up-line">
                  Sing Up
                </Button>
              </div>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default App;
