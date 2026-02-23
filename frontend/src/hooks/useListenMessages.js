import { useEffect} from 'react'
import { useSocketContext } from '../context/SocketContext'
import useConversation from '../ZustandStore/useConversation';

export const useListenMessages = () => {
const { socket  } = useSocketContext();
const {messages,setMessages} = useConversation();
useEffect(() => {

    socket?.on("newMessage", (newMessage) => {
        newMessage.shouldShake = true;
        setMessages([...messages,newMessage])
    });

    return () => socket?.off("newMessage")
}, [ socket,messages,setMessages])

}
