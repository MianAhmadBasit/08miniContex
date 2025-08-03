import React, {useContext} from 'react'
import UserContext from '../context/UserContext'

function Profile() {
    
    const {user} = useContext(UserContext)
    
    if (!user.username) return <div>please login</div>
    
else if (!user.username || !user.password) return <div>please enter username and password</div>

 else return <div>Welcome {user.username} & {user.password}</div>
}

export default Profile