import Button from '../Shared/Button'
import Card from '../Shared/Card'

const Audio = () => {
  return (
    <div className="space-y-8">
        <div className="grid grid-cols-2 gap-4">
                <Card title="Sushant Chaudhary">
                    <div className='flex flex-col items-center'>
                        <img src='/images/avt.avif' alt='avt' className='w-40 h-40 rounded-full object-vo
                        ' />
                    </div>
                </Card>

                <Card title="Prashant Chaudhary">
                    <div className='flex flex-col items-center '>
                        <img src='/images/avt.avif' alt='avt' className='w-40 h-40 rounded-full object-vo
                        ' />
                    </div>
                </Card>
        </div>

        <div className="flex justify-between items-center">
            <div className="space-x-4 space-y-2">
                <button className="bg-amber-500 text-white w-12 h-12 rounded-full hover:bg-amber-400 hover:text-white"><i className="ri-mic-line"></i></button>
            </div>
            <Button type="danger" icon="close-circle-fill">End</Button>
        </div>
    </div>
  )
}

export default Audio
