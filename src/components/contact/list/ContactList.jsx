import Contact from '../Contact'
const ContactList = ({id, name, number}) => {
    return (
        <Contact id={id} name={name} number={number}/>
    )
}

export default ContactList;