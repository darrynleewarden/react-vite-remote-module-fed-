

const MyReactComponent = ({ message }: { message: string }) => {
    return (
        <div style={{ padding: '20px', border: '1px solid blue' }}>
            <h2>Hello from React!</h2>
            <p>{message}</p>
        </div>
    );
};

export default MyReactComponent;