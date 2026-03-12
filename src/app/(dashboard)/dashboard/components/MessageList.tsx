import MessageCard from "@/components/MessageCard"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"

const MessageList = () => {

    const fetchMessages = async () => {
        const res = await axios.get("/api/get-messages")
        return res.data
    }
    const {data,isLoading, isError} = useQuery({
        queryKey: ["messages"],
        queryFn: fetchMessages
    })

    if (isLoading) {
        return <div className="text-center py-10">Loading messages...</div>
    }

    if (isError) {
        return <div className="text-center py-10 text-red-500">Error fetching messages</div>
    }
  return (
    <div>
        {data?.map((message: any) => (
            <MessageCard key={message._id} />
        ))}
    </div>
  )
}

export default MessageList