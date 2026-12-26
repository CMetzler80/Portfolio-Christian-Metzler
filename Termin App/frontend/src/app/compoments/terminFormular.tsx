import { useState } from "react";
import { SyntheticEvent } from 'react';




// Define the Termin type typescript
type Termin = {
    id: string;
    title: string;
    start: string;
    end: string;
};

type Props = {
    onClose: () => void;
    onSave: (termin: Termin) => void;
};

const Formular = ({ onClose, onSave }: Props) => {


    // States für die Formularfelder
    const [title, setTitle] = useState("");
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");

    //Function to handle form submission
    const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault(); // 1. Neuladen verhindern


        const neuerTermin: Termin = {
            id: crypto.randomUUID(),
            title: title,
            start: start,
            end: end,
        };

        onSave(neuerTermin); // Termin nach oben melden
        onClose();           // Formular schließen
        console.log('Formular wurde abgeschickt!');
    };


    const styles: Record<string, React.CSSProperties> = {
        overlay: {
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
        },
        modal: {
            background: "white",
            color: "black",
            padding: 24,
            borderRadius: 8,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            width: 320,
        },
        input: {
            padding: 8,
            borderRadius: 8,
            border: "1px solid black",
            textAlign: "center",
        },
        submitButton: {
            padding: 8,
            borderRadius: 8,
            border: "1px solid black",
            background: "lightgray",
            color: "black",
            cursor: "pointer",
        },
        label: {
            justifyItems: "center",
        },
    };

    return (
        <div style={styles.overlay}>
            <form style={styles.modal} onSubmit={handleSubmit}>
                <h2 style={{textAlign: "center"}} ><b>Neuen Termin erstellen</b></h2>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <label style={styles.label} htmlFor="Termin">Termin</label>
                    <input type="text"
                        style={styles.input}
                        name="Termin"
                        placeholder="Termin"
                        value={title}
                        required
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <label style={styles.label} htmlFor="Termin Anfang">Anfang</label>
                    <input type="datetime-local"
                        name="Termin Anfang"
                        style={styles.input}
                        value={start}
                        onChange={(e) => setStart(e.target.value)}
                        required
                    />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <label style={styles.label} htmlFor="Ende">Ende</label>
                    <input type="datetime-local"
                        style={styles.input}
                        name="Ende"
                        value={end}
                        onChange={(e) => setEnd(e.target.value)}
                        required
                    />
                </div>

                <button type="button" onClick={onClose} style={styles.submitButton}>Abbrechen</button>
                <button type="submit" style={styles.submitButton}>Termin erstellen</button>
            </form>
        </div>
    );
}

export default Formular;