import sqlite3

DB_NAME = "car_predictor.db"


def create_tables():
    conn = sqlite3.connect(DB_NAME)
    cur = conn.cursor()

    cur.execute("""
    CREATE TABLE IF NOT EXISTS predictions(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        car TEXT,
        year INTEGER,
        price REAL,
        status TEXT
    )
    """)

    conn.commit()
    conn.close()


def save_prediction(car, year, price, status="Good"):
    conn = sqlite3.connect(DB_NAME)
    cur = conn.cursor()

    cur.execute("""
    INSERT INTO predictions(car, year, price, status)
    VALUES (?, ?, ?, ?)
    """, (car, year, price, status))

    conn.commit()
    conn.close()


def get_history():
    conn = sqlite3.connect(DB_NAME)
    cur = conn.cursor()

    cur.execute("""
    SELECT id, car, year, price, status
    FROM predictions
    ORDER BY id DESC
    """)

    rows = cur.fetchall()
    conn.close()

    history = []

    for row in rows:
        history.append({
            "id": row[0],
            "car": row[1],
            "year": row[2],
            "price": row[3],
            "status": row[4]
        })

    return history