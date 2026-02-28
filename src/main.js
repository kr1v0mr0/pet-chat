import './style.css'
import {ActiveChatComponent} from './components/ActiveChat'
import {ChatItemComponent, ListenChatClick} from './components/ChatItem'
import { chats, chatsList } from './api'
import {ChatFormComponent, ListenFormSubmit} from './components/ChatForm'
import { addMyMessageToChat } from './api/chats'
const App = () => {
  let activeChatId=0;
  const render = () => {
    const ChatItems=chatsList.map((chatElement, index) => ChatItemComponent(
      chatElement.name,
      chatElement.avatar,
      chatElement.lastMessage.text,
      chatElement.lastMessage.time,
      index,
  )).join('')

  const ActiveChat = ActiveChatComponent(chats.find((activeChatElement) => activeChatElement.id === activeChatId));
  const ChatForm = ChatFormComponent();
  document.querySelector('#app').innerHTML = `
    <div class="chats">
      ${ChatItems}
    </div>
    <div class="active">
      ${ActiveChat}
      <div class="message-form">
        ${ChatForm}
      </div>
    </div>
  `
    ListenChatClick(document.querySelector('.chats'), (clickedIndex) => {
      activeChatId=clickedIndex;
      render();
    })

    ListenFormSubmit(document.querySelector('form'), (e) => {
      console.log('form submitted', e)
      const myInputForm = e.currentTarget.querySelector('[name=mymessage]');
      if(!myInputForm || !myInputForm.value){
        return false;
      }
      addMyMessageToChat(activeChatId,myInputForm.value)
      render();
    })
  }
  render();
  
}

App();