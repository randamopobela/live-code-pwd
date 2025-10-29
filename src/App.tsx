import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [jumlahHuruf, setJumlahHuruf] = useState<Array<[string, number]>>([]);

    const fetchAPI = async () => {
        const response = await fetch(
            "https://www.random.org/strings/?num=10&len=32&upperalpha=on&unique=off&format=plain "
        );

        const data = await response.text();
        const stringData = data.trim().split("\n");

        const hitungHuruf: any = {};
        for (const str of stringData) {
            for (const char of str) {
                if (/[A-Z]/.test(char)) {
                    hitungHuruf[char] = (hitungHuruf[char] || 0) + 1;
                }
            }
        }

        console.log(stringData);
        const jumlahHuruf: any = Object.entries(hitungHuruf).sort(([a], [b]) =>
            a.localeCompare(b)
        );

        setJumlahHuruf(jumlahHuruf);
    };

    useEffect(() => {
        fetchAPI();
    }, [0]);

    return (
        <div className="flex flex-col justify-center gap-2">
            <h1 className="text-3xl font-bold">Hello Purwadhika Student !</h1>
            <p>Result:</p>
            <div>
                <ol>
                    {jumlahHuruf.map(([huruf, jumlah], index) => (
                        <li
                            key={huruf}
                            style={{
                                color: index % 2 === 1 ? "red" : "black",
                            }}
                        >
                            {huruf} : {jumlah}
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

export default App;
