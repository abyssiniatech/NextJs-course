
type Props = {
    params: {
        id: string
    }}
const page = ({params}: Props) =>{
    return <p>contact page  {params.id}</p>
}
export default page