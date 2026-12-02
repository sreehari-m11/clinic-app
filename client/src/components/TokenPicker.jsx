import { useEffect } from "react";
import { useState } from "react";
import Loading from "./Loading";

export default function TokenPicker({ doctorId }) {
    const [selectedToken, setSelectedToken] = useState(null);
    const [tokens, setTokens] = useState([]);
    const [loading, setLoading] = useState(false);
    const today = new Date().toLocaleDateString("en-CA");
    const d = new Date();
    const [date, setDate] = useState(today)
    let tomorrow = new Date(d);
    tomorrow.setDate(d.getDate() + 1);
    let nextDay = tomorrow.toLocaleDateString("en-CA");
    let day = "Today"
    if (date !== today) {
        day = "Tomorrow"
    }

    function dateHandler() {
        if (date === today) {
            setDate(nextDay);
        } else {
            setDate(today);
        }
    }

    useEffect(() => {
        setSelectedToken(null);
        setLoading(true);
        fetch(`http://localhost:5000/api/doctors/${doctorId}/tokens?date=${date}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Doctor not found!");
                }
                return res.json();
            })
            .then((data) => {
                setLoading(false);
                setTokens(data);
            })
            .catch(err => {
                setLoading(false)
                console.log(err);
            })
    }, [doctorId, date])

    return (
        <div className="flex flex-col gap-2">

            <div className="flex items-center gap-8">
                <h4 className="text-2xl">Choose a token for {day}</h4>
                {date === today ?
                    <button className="border border-slate-400 px-3 py-2 font-normal rounded-xl bg-green-600 text-white
                hover:bg-green-800 hover:cursor-pointer" onClick={dateHandler}>Choose for Tomorrow</button> :
                    <button className="border border-slate-400 px-3 py-2 font-normal rounded-xl bg-green-600 text-white
                hover:bg-green-800 hover:cursor-pointer" onClick={dateHandler}>Choose for Today</button>
                }
            </div>
            <div className="flex gap-2 items-center">
                <p className="border border-slate-400 px-2 font-normal rounded-lg bg-green-50">{date}</p>

            </div>
            {loading ? <Loading /> :
                <div className="grid grid-cols-6 gap-2 py-4">
                    {tokens.map((token) => {
                        return (
                            <button key={token._id} disabled={token.tokenState !== "available"} className={`border  p-4 rounded-xl hover:cursor-pointer disabled:cursor-not-allowed
                                ${token.tokenNumber === selectedToken ? "bg-green-800 border-green-800 text-white" : token.tokenState === "locked" ? "bg-amber-100 border-amber-700" : token.tokenState === "confirmed" ? "bg-gray-700 border-gray-700 text-white" : "bg-slate-50 border-green-800 hover:bg-green-100 text-green-900"}`}
                                onClick={() => setSelectedToken(token.tokenNumber)}>{token.tokenNumber}</button>
                        )
                    })}
                </div>
            }
            <div className="py-4">
                <div className="flex items-center gap-2">
                    <div className="size-4 bg-slate-50 border-2 border-green-800 rounded-sm"></div>
                    <p>Available</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="size-4 bg-amber-100 border-2 border-amber-700 rounded-sm"></div>
                    <p>Locked by someone</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="size-4 bg-gray-700 border-2 border-gray-700 rounded-sm"></div>
                    <p>Booked by someone</p>
                </div>
            </div>
            <button disabled={selectedToken === null} className="bg-green-800 text-white py-2 rounded-xl font-medium transition-all delay-50 duration-75 ease-in hover:cursor-pointer hover:bg-green-900 disabled:bg-gray-100 disabled:text-slate-600 disabled:border-2 disabled:border-green-200 disabled:cursor-not-allowed">
                Book Token {selectedToken}</button>

        </div>
    )
}