// import { useState, useEffect } from "react";

// function Lamp({ size, color }) {
//     console.log("3. Lamp 함수 실행", color);
    
//     return (
//         <div style={{
//             width: size,
//             height: size,
//             borderRadius: size / 2,
//             backgroundColor: color
//         }} />
//     );
// }

// function TrafficLight({ size, colors }) {
//     const [selected, setSelected] = useState("red");

//     useEffect(() => {
//         console.log("신호등 자동 실행!");
//     },[]);

//     console.log("2. TrafficLight 함수 실행");

//     function changeColor() {
//         setSelected("yellow");
//     }

//     function waitYellow() {
//         setTimeout(changeColor, 3000);
//     }

//     function changeRed() {
//     setSelected("red");
//     }
    
//     function changeGreen() {
//     setSelected("green");
//     }

//     function changeBlue() {
//     setSelected("blue");
//     }
    
//     return (
//         <div style={{
//             backgroundColor: 'black',
//             margin: 10,
//             padding: 10,
//             border: '1px solid gray',
//             borderRadius: 10,
//             display: 'inline-block'
//         }}>
//             <button onClick={changeColor}>
//                 노랑 선택 (현재 {selected})
//             </button>

//             <button onClick={changeRed}>
//                 빨강 선택
//             </button>

//             <button onClick={changeGreen}>
//                 초록 선택
//             </button>

//             <button onClick={changeBlue}>
//                 파랑 선택
//             </button>

//             <button onClick={waitYellow}>
//                 3초 뒤 노랑
//             </button>

//             {colors.map(item => (
//                 <Lamp
//                     key={item}
//                     size={size}
//                     color={item === selected ? item : "gray"}
//                 />
//             ))}
//         </div>
//     );
// }

// export default TrafficLight;