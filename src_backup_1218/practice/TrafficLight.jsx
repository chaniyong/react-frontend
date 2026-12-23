function TrafficLight({ size }) {
    return (
        <div style={{
            backgroundColor: 'black',
            margin: 10,
            padding: 10,
            border: '1px solid gray',
            borderRadius: 10,
            display: 'inline-block'
        }}>
            <Lamp size={size} color="red" />
            <Lamp size={size} color="green" />
            <Lamp size={size} color="yellow" />
        </div>
    );
}

export default TrafficLight;