import { Button } from'./styles'

function DefaultButton({children, theme, ...props}){
    console.log(props)
    return (
        <Button {...props} theme={theme}>{children}</Button>
    )
}

export default DefaultButton