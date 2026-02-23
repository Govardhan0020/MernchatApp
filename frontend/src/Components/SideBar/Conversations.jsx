import useGetConversations from "../../hooks/useGetConversations";
import Conversation from "./Conversation";
import { getRandomEmoji } from "../../Utils/emoji";

export default function Conversations() {
  const { loading, conversations } = useGetConversations();
  console.log("conversatioms", conversations);

  return (
    <div className="py-2 flex flex-col overflow-auto">
      {conversations.map((conversation, idx) => (
        <Conversation
          key={conversation._id}
          conversation={conversation}
          emoji={getRandomEmoji()}
          lastIdx={idx === conversations.length - 1}
        />
      ))}
	
      
 
      {loading ? <div className="loading loading-spinner"> </div> : null}
    </div>
  );
}
