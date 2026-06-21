import Button from "../Shared/Button"
import Card from "../Shared/Card"
import Divider from "../Shared/Divider"
import IconButton from "../Shared/IconButton"

const Post = () => {
  return (
    <div className="space-y-8">
      {
        Array(20).fill(0).map((item,index)=>(
          <Card key={index}>
            <div className="space-y-3">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit sequi perspiciatis aliquam sint laboriosam porro exercitationem, dignissimos fugiat aliquid officiis! Laudantium ab facere beatae fugit perspiciatis ad culpa impedit fugiat.</p>
              <div className="flex justify-between items-center">
                <label className="text-base font-normal">Jan 2, 2030 07:30 PM</label>
                <div className="flex gap-3 items-center">
                  <IconButton type="info" icon="edit-line" />
                  <IconButton type="danger" icon="delete-bin-4-line" />
                </div>
              </div>
              <Divider />
              <div className="space-x-4">
                <Button type="info" icon="thumb-up-line">20K</Button>
                <Button type="warning" icon="thumb-down-line">20K</Button>
                <Button type="danger" icon="chat-ai-line">20K</Button>
              </div>
            </div>
          </Card>
        ))
      }
    </div>
  )
}

export default Post
