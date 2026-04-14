export const SvgHoc = (OriginalComponent) => {
    const NewComponent = props => {
        const newProps = {
            width: '250px',
            height: '250px',
            ...props
        }
        return <>
            <OriginalComponent {...newProps} />
        </>
    }
    return NewComponent
}