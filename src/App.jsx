// import { useState } from "react";

// import { Otp } from "./otp/Otp";

// export default function App() {
//   const [birthYear, setBirthYear] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (birthYear) {
//       alert(`You entered: ${birthYear}`);
//     } else {
//       alert("Please enter your birth year");
//     }
//   };

//    return(
//       <div className="flex item-center justify-center min-h-screen bg-[#0d2a4d]">
//            <div className="text-center p-30 shadow-xl ">

//             <h1 className="text-xl font-bold text-cyan-400 inline"> Webinar.</h1><span className="text-xl font-bold text-white">gg</span>

//             <div className="p-3 pt-4"> 
//                <h1 className="text-bold text-xl text-white"> Verify Your Age</h1>
//             </div>
//             <div className="pt-5  text-white font-semibold ">
//                  Please enter your birth year. This data will not store
//             </div>

//              <form onSubmit={handleSubmit} className="pt-5">
//               <input type="number" placeholder="Enter birth Age"
//                   className=" w-full px-4 py-2 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 mb-6"
//                   value={birthYear}
//                   onChange={(e)=>setBirthYear(e.target.value)}
//               />
//               <button type="submit" 
//                 className="border rounded-md w-full bg-gray-500 hover:bg-gray-600 py-2 text-white font-medium transition"
//               >Continue</button>
//              </form>
              
//            </div>
//       </div>
//    );
  
// }


// // export default function App() {
// //   function handleSubmit(e) {
// //     e.preventDefault(); // stop page reload
// //     alert("Form submitted, but page didn’t reload!");
// //   }

// //   return (
// //     <form onSubmit={handleSubmit}>
// //       <button type="submit" className="cursor-pointer"> Submit</button>
// //     </form>
// //   );
// // }


// // return (
// //     <div className="flex items-center justify-center min-h-screen bg-[#0d2a4d]">
// //       <div className="bg-[#0d2a4d] text-center p-6 rounded-xl shadow-lg w-[400px]">
// //         {/* Logo / Title */}
// //         <h1 className="text-xl font-bold text-cyan-400 mb-6">Webinar.gg</h1>

// //         {/* Heading */}
// //         <h2 className="text-white text-lg font-semibold mb-2">Verify Your Age</h2>
// //         <p className="text-gray-300 text-sm mb-6">
// //           Please confirm your birth year. This data will not be stored.
// //         </p>

// //         {/* Form */}
// //         <form onSubmit={handleSubmit}>
// //           <input
// //             type="number"
// //             placeholder="Your Birth Year"
// //             className="w-full px-4 py-2 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 mb-4"
// //             value={birthYear}
// //             onChange={(e) => setBirthYear(e.target.value)}
// //           />
// //           <button
// //             type="submit"
// //             className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-md font-medium transition"
// //           >
// //             Continue
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );

// import { GiveOtp} from "./otp/Otp";
//  function App(){
   
//   return <div className="min-h-screen bg-blue-500">
//        <GiveOtp></GiveOtp>
//   </div>
// }

// export default App;

import React, { useRef, useState } from "react";

// Child Component: Single OTP input box
function SubOtpBox({ reference, onDone, goBack }) {
  return (
    <input
      type="text"
      maxLength="1"
      ref={reference}
      className="w-12 h-12 text-center border-2 border-gray-400 rounded-lg m-2 text-xl focus:outline-none focus:border-blue-500"
      onChange={(e) => {
        if (e.target.value !== "") {
          onDone(); // move to next input
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Backspace" && e.target.value === "") {
          goBack(); // move back if empty
        }
      }}
    />
  );
}

// Parent Component: OTP with multiple boxes
export default function App({ number = 4 }) {
  const ref = useRef(Array(number).fill(null));
  const [otp, setOtp] = useState(Array(number).fill(""));
  const [disabled, setDisabled] = useState(true);

  const checkOtp = (newOtp) => {
    setOtp(newOtp);
    if (newOtp.every((val) => val !== "")) {
      setDisabled(false); // enable button once OTP is filled
    } else {
      setDisabled(true);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="flex justify-center">
        {Array(number)
          .fill(0)
          .map((_, index) => (
            <SubOtpBox
              key={index}
              reference={(e) => (ref.current[index] = e)}
              onDone={() => {
                if (index + 1 < number) {
                  ref.current[index + 1].focus();
                }
                const newOtp = [...otp];
                newOtp[index] = ref.current[index].value;
                checkOtp(newOtp);
              }}
              goBack={() => {
                if (index > 0) {
                  ref.current[index - 1].focus();
                }
                const newOtp = [...otp];
                newOtp[index] = "";
                checkOtp(newOtp);
              }}
            />
          ))}
      </div>

      <button
        disabled={disabled}
        className={`mt-6 px-6 py-2 rounded-lg text-white ${
          disabled ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
        }`}
        onClick={() => alert(`Your OTP is: ${otp.join("")}`)}
      >
        Sign Up
      </button>
    </div>
  );
}
