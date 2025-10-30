import {Router, useRouter} from 'next/router';


// export default function username(){
//     const {query} = useRouter();
//     return(
//         <h1>Username {query.username}</h1>
//     )
// }


const username = () => {
    const router = useRouter();
    return(
        <h1>Username {router.query.username}</h1>
    )
}
export default username;