import { useContext, useEffect, useRef, useState } from "react"
import CatchError from "../../lib/CatchError"
import Button from "../Shared/Button"
import Context from "../../Context"
import { toast } from "react-toastify"
import socket from "../../lib/socket"
import { useParams } from "react-router-dom"
import { notification } from "antd"

const config = {
    iceServers : [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
}

interface OnOfferInterface {
    offer: RTCSessionDescriptionInit,
    from: string
}

interface OnAnswerInterface {
    answer: RTCSessionDescriptionInit,
    from: string
}

interface OnCandidateInterface {
    candidate: RTCIceCandidateInit,
    from: string
}

type CallType = "pending" | "calling" | "Incomming" | "talking" | "end"

const Video = () => {
    const {session} = useContext(Context)
    const {id} = useParams();
    const [notify,notifyUi] = notification.useNotification()

    const localvideoContainerRef = useRef<HTMLDivElement | null>(null)
    const remotevideoContainerRef = useRef<HTMLDivElement | null>(null)

    const localVideoRef = useRef<HTMLVideoElement | null>(null)
    const remoteVideoRef = useRef<HTMLVideoElement | null>(null)
    const localstreamRef = useRef<MediaStream | null>(null)
    const RtcRef = useRef<RTCPeerConnection | null>(null)
    const audio = useRef<HTMLAudioElement | null>(null)

    const [isVideoSharing,setisVideoSharing] = useState(false)
    const [isScreenSharing,setisScreenSharing] = useState(false)
    const [isMuted,setisMuted] = useState(false)
    const [status,setStatus] = useState<CallType>("pending")


    
    const toggleScreen = async() =>{
       try {
            const localVideo =  localVideoRef.current        
            if(!localVideo)
                return
            if(!isScreenSharing ){
                const stream = await navigator.mediaDevices.getDisplayMedia({video:true})
                

                localVideo.srcObject = stream
                localstreamRef.current = stream
                setisScreenSharing(true)
            }else{
                const localstream = localstreamRef.current
                if(!localstream)
                    return

                localstream.getTracks().forEach(track => {
                    track.stop()

                })
                
                localVideo.srcObject = null
                localstreamRef.current = null
                setisScreenSharing(false)
            }
        } catch (err) {
            CatchError(err)
        }
    }

    const toggleVideo = async() =>{
        try {
            const localvideo = localVideoRef.current
            if(!localvideo)
                return 

            if(!isVideoSharing){
                const stream =   await navigator.mediaDevices.getUserMedia({video:true,audio:true})

                localvideo.srcObject = stream
                localstreamRef.current = stream
                setisVideoSharing(true)
                setisMuted(true)
            }else{
                const localstream = localstreamRef.current
                if(!localstream)
                    return
                localstream.getTracks().forEach(track => {
                    track.stop()

                })
                localvideo.srcObject = null
                localstreamRef.current = null
                setisVideoSharing(false)
                setisMuted(false)
            }
            

        } catch (err) {
            CatchError(err)
        }
    }

    const toggleMic = async() =>{
        try {
            const localStream = localstreamRef.current
            if(!localStream)
                return

            const audioTrack = localStream.getTracks().find((track)=>track.kind === "audio")
            if(audioTrack){
                audioTrack.enabled = !audioTrack.enabled
                setisMuted(audioTrack.enabled)
            }
        
        } catch (err) {
            CatchError(err)
        }
    }

    const toogleFullScreen = (type:"local" | "remote")=>{
        try {
            if(!isVideoSharing || isScreenSharing)
                return toast.warning('Please Start your Vido First !')

            const videoContainer = type === "local" ? localvideoContainerRef.current : remotevideoContainerRef.current
            if(!videoContainer)
                return

            if(!document.fullscreenElement){
                videoContainer.requestFullscreen()
            }else{
                document.exitFullscreen()
            }
            
        } catch (err) {
            CatchError(err)
        }
    }

    const WebRTCConnection = ()=>{
        RtcRef.current = new RTCPeerConnection(config)
        const localstream = localstreamRef.current

        if(!localstream)
            return 

        localstream.getTracks().forEach((track)=>{
            RtcRef.current?.addTrack(track,localstream)
        })
        
        RtcRef.current.onicecandidate = (e) => {
            if (e.candidate) {
                socket.emit("candidate",{candidate:e.candidate,to:id})
            }
        }

       RtcRef.current.onconnectionstatechange = ()=>{
        console.log(RtcRef.current?.connectionState)
       }

        RtcRef.current.ontrack = (e) => {
            const remoteStream = e.streams[0]
            const remoteVideo = remoteVideoRef.current
            if (!remoteStream || !remoteVideo)
                return

            remoteVideo.srcObject = remoteStream
  
        }
    //    localstream.getTracks().forEach((track)=>{
    //     RtcRef.current?.addTrack(track,localstream)
    //    })

      
    }
    const startCall = async()=>{
        try {
            if(!isVideoSharing && !isScreenSharing)
                return RtcRef.current?.setRemoteDescription(new RTCSessionDescription({type:"offer",sdp:offer.sdp})).then(()=>{
                    return RtcRef.current?.createAnswer().then(answer=>{
                        return RtcRef.current?.setLocalDescription(answer)
                    })
                }).catch(err=>{
                    CatchError(err)
                })

            WebRTCConnection()
            
            if(!RtcRef.current)
                return

            const offer =  await RtcRef.current.createOffer()
            await RtcRef.current.setLocalDescription(offer)
            console.log('startCall: set local description, signaling state:', RtcRef.current.signalingState)
            setStatus("calling")
            notify.open({
                title:"Abc",
                description:"Calling....",
                duration:30,
                placement:"bottomRight",
                actions:[
                    <button key="end" 
                        className="bg-rose-400 px-3 py-1 rounded text-white hover:bg-rose-500">
                        End Call
                    </button>
                ]
            })
            socket.emit("offer",{offer,to:id})


        } catch (err) {
            CatchError(err)
        }
    }

    const Accept = async(payload:OnOfferInterface)=>{
        try {
            WebRTCConnection()
            if(!RtcRef.current)
                return

            const offer = new RTCSessionDescription(payload.offer)
            await RtcRef.current.setRemoteDescription(offer)
            console.log('Accept: set remote description (offer), signaling state:', RtcRef.current.signalingState)

            const answer = await RtcRef.current.createAnswer()
            await RtcRef.current.setLocalDescription(answer)
            console.log('Accept: set local description (answer), signaling state:', RtcRef.current.signalingState)
            
            socket.emit("answer",{answer,to: payload.from})        

        } catch (err) {
            CatchError(err)   
        }
    }

    const EndCall = () =>{
        
    }

    // Event Listeners 
    const onOffer = (payload:OnOfferInterface)=>{
        console.log(payload)
        setStatus("Incomming")
        notify.open({
        title:"Sushant",
        description:"Incomming Call",
        duration: 30,
        placement:"bottomRight",
        actions:[
            <div key="calls" className="space-x-4">
                <button className="bg-green-400 px-3 py-1 rounded text-white hover:bg-green-500" onClick={()=>Accept(payload)}>Accept</button>
                <button className="bg-rose-400 px-3 py-1 rounded text-white hover:bg-rose-500" onClick={()=>EndCall(payload)}>End Call</button>
            </div>
        ]
       })
    }

    // Connect both user via WebRTC
    const onCandidate = async(payload:OnCandidateInterface) =>{
        try {
            if(!RtcRef.current)
                return

            const candidate = new RTCIceCandidate(payload.candidate)
            await RtcRef.current.addIceCandidate(candidate)

        } catch (err) {
            CatchError(err)
        }
    }

    const onAnswer = async(payload:OnAnswerInterface) =>{
        try {
            if(!RtcRef.current)
                return

            console.log('onAnswer: current signaling state:', RtcRef.current.signalingState)
            if (RtcRef.current.signalingState === 'have-local-offer') {
                const answer = new RTCSessionDescription(payload.answer)  
                await RtcRef.current.setRemoteDescription(answer)
                console.log('onAnswer: set remote description successful')
            } else {
                console.log('Cannot set remote answer, current state:', RtcRef.current.signalingState)
            }
        } catch (err) {
            console.error('onAnswer error:', err)
            CatchError(err)
        }
    }

    useEffect(()=>{
        toggleVideo()
        socket.on("offer",onOffer)
        socket.on("candidate",onCandidate)
        socket.on("answer", onAnswer)

        return ()=>{
            socket.off("offer",onOffer)
            socket.off("candidate",onCandidate)
            socket.off("answer", onAnswer)
        }
    },[])

    useEffect(()=>{
        if(status === "pending" || status === "Incomming")
            return

        if(!audio.current){
            audio.current = new Audio()
        }

        if(status === "calling"){
            audio.current.pause()
            audio.current.src = "/sound/ring.mp3"
            audio.current.currentTime = 0
            audio.current.load()
            audio.current.play()
        }
    },[status])
  return (
    <div className="space-y-8">
        <div ref={remotevideoContainerRef} className="bg-black w-full h-0 relative pb-[56.25%] rounded-xl">
            <video ref={remoteVideoRef} className="w-full h-full absolute top-0 left-0" autoPlay playsInline></video>
            <button className="absolute bottom-5 left-5 text-xs px-2.5 py-1 rounded-lg text-white bg-white" style={{
                background:'rgba(0,0,0,0.7)'
            }}>Sushant Chaudhary</button>

            <button onClick={()=>toogleFullScreen('remote')} className="absolute bottom-5 right-5  text-xs px-2.5 py-1 rounded-lg text-white bg-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110" style={{
                background:'rgba(0,0,0,0.7)'
            }}><i className="ri-fullscreen-exit-line"></i></button>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div ref={localvideoContainerRef} className="bg-black w-full h-0 relative pb-[56.25%] rounded-xl">
                <video ref={localVideoRef} className="w-full h-full absolute top-0 left-0" autoPlay playsInline></video>
                <button className="absolute bottom-5 left-5 text-xs px-2.5 py-1 rounded-lg text-white bg-white" style={{
                    background:'rgba(0,0,0,0.7)'
                }}>{session && session.fullname}</button>
                <button onClick={()=>toogleFullScreen('local')} className="absolute bottom-2 right-2  text-xs px-2.5 py-1 rounded-lg text-white bg-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110" style={{
                        background:'rgba(0,0,0,0.7)'
                }}><i className="ri-fullscreen-exit-line"></i></button>
            </div>
            <Button type="primary" icon="user-add-line" >Add</Button>
        </div>

        <div className="flex justify-between items-center">
            <div className="space-x-4 space-y-2">
                <button onClick={toggleVideo} 
                    className={`${isVideoSharing ? "bg-green-500" : "bg-green-400"}   text-white w-12 h-12 rounded-full hover:bg-green-400 hover:text-white`}>
                    {
                        isVideoSharing ? 
                        <i className="ri-video-on-ai-line"></i>
                        :
                        <i className="ri-video-off-line"></i>
                    }
                </button>

                <button onClick={toggleMic} className="bg-amber-500 text-white w-12 h-12 rounded-full hover:bg-amber-400 hover:text-white">
                    {
                        isMuted ?
                        <i className="ri-mic-line"></i>
                        :
                        <i className="ri-mic-off-line"></i>
                    }
                </button>
                <button onClick={toggleScreen} 
                    className={`${isVideoSharing ? "bg-blue-500" : "bg-blue-400"}  text-white w-12 h-12 rounded-full hover:bg-blue-400 hover:text-white`}>
                    {
                        isScreenSharing ?
                        <i className="ri-tv-2-line"></i>
                        :
                        <i className="ri-tv-2-line"></i>  
                    }
                </button>
            </div>
            <div className="space-x-4">
                <Button type="success" icon="phone-line" onClick={startCall}>Call</Button>
                
            </div>
        </div>
        {notifyUi}
    </div>
  )
}

export default Video
