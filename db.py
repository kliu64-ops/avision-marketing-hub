import json
import os
import sqlite3
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DB_PATH = os.path.join(DATA_DIR, "marketing.db")


def get_conn():
    os.makedirs(DATA_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
    CREATE TABLE IF NOT EXISTS agents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        title TEXT DEFAULT 'BROKER',
        phone TEXT DEFAULT '',
        email TEXT DEFAULT '',
        instagram TEXT DEFAULT '',
        wechat TEXT DEFAULT '',
        website TEXT DEFAULT 'www.avisionhome.com',
        qr_url TEXT DEFAULT 'https://www.avisionhome.com',
        avatar_data TEXT DEFAULT '',
        qr_data TEXT DEFAULT '',
        is_default INTEGER DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS listings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mls_number TEXT DEFAULT '',
        address TEXT NOT NULL,
        city TEXT DEFAULT '',
        price TEXT DEFAULT '',
        status TEXT DEFAULT '即将上市',
        beds TEXT DEFAULT '3',
        baths TEXT DEFAULT '2',
        parking TEXT DEFAULT '1',
        sqft TEXT DEFAULT '',
        open_house_time TEXT DEFAULT '',
        highlights TEXT DEFAULT '',
        photos_json TEXT DEFAULT '[]',
        agent_id INTEGER,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS saved_designs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        template_type TEXT NOT NULL,
        colorway TEXT DEFAULT 'blue',
        title TEXT DEFAULT '',
        config_json TEXT DEFAULT '{}',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # Seed default brokerage agent if empty
    cur.execute("SELECT COUNT(*) FROM agents")
    if cur.fetchone()[0] == 0:
        cur.execute("""
        INSERT INTO agents (name, title, phone, email, instagram, wechat, website, qr_url, is_default)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
        """, (
            "Kenny Liu",
            "BROKER",
            "416-856-1997",
            "kliu64@gmail.com",
            "kennyliu.toronto",
            "kennyliu001",
            "www.avisionhome.com",
            "https://www.avisionhome.com",
        ))

    # Seed sample listing if empty
    cur.execute("SELECT COUNT(*) FROM listings")
    if cur.fetchone()[0] == 0:
        default_highlights = "\n".join([
            "奇丽思卡尔5星级的家，优雅超豪华私人住宅",
            "12英尺高天花板与落地窗，露天露台设计",
            "24小时礼宾管家服务，代客泊车与专属电梯直达",
            "一览无余城市与湖景视野，全屋高端 Wolf / Miele 厨电",
        ])
        cur.execute("""
        INSERT INTO listings (mls_number, address, city, price, status, beds, baths, parking, sqft, open_house_time, highlights, photos_json, agent_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
        """, (
            "N1234567",
            "50 Acadia Ave",
            "万锦市 Markham",
            "$1,680,000",
            "即将上市",
            "3",
            "2",
            "1",
            "2,200 sq.ft",
            "Sat & Sun 2:00 PM - 4:00 PM",
            default_highlights,
            "[]",
        ))

    conn.commit()
    conn.close()


def list_agents():
    conn = get_conn()
    rows = [dict(r) for r in conn.execute("SELECT * FROM agents ORDER BY is_default DESC, id ASC").fetchall()]
    conn.close()
    return rows


def upsert_agent(data):
    conn = get_conn()
    cur = conn.cursor()
    agent_id = data.get("id")
    if data.get("is_default"):
        cur.execute("UPDATE agents SET is_default = 0")

    fields = (
        data.get("name", "").strip() or "Agent Name",
        data.get("title", "BROKER").strip(),
        data.get("phone", "").strip(),
        data.get("email", "").strip(),
        data.get("instagram", "").strip(),
        data.get("wechat", "").strip(),
        data.get("website", "www.avisionhome.com").strip(),
        data.get("qr_url", "https://www.avisionhome.com").strip(),
        data.get("avatar_data", ""),
        data.get("qr_data", ""),
        1 if data.get("is_default") else 0,
    )

    if agent_id:
        cur.execute("""
        UPDATE agents
        SET name=?, title=?, phone=?, email=?, instagram=?, wechat=?, website=?, qr_url=?, avatar_data=?, qr_data=?, is_default=?
        WHERE id=?
        """, fields + (agent_id,))
    else:
        cur.execute("""
        INSERT INTO agents (name, title, phone, email, instagram, wechat, website, qr_url, avatar_data, qr_data, is_default)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, fields)
        agent_id = cur.lastrowid

    conn.commit()
    row = dict(cur.execute("SELECT * FROM agents WHERE id=?", (agent_id,)).fetchone())
    conn.close()
    return row


def delete_agent(agent_id):
    conn = get_conn()
    conn.execute("DELETE FROM agents WHERE id=?", (agent_id,))
    conn.commit()
    conn.close()


def list_listings():
    conn = get_conn()
    rows = [dict(r) for r in conn.execute("SELECT * FROM listings ORDER BY updated_at DESC, id DESC").fetchall()]
    for r in rows:
        try:
            r["photos"] = json.loads(r.get("photos_json") or "[]")
        except Exception:
            r["photos"] = []
    conn.close()
    return rows


def upsert_listing(data):
    conn = get_conn()
    cur = conn.cursor()
    listing_id = data.get("id")
    photos_json = json.dumps(data.get("photos", []), ensure_ascii=False)
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    fields = (
        data.get("mls_number", "").strip(),
        data.get("address", "").strip() or "New Property Address",
        data.get("city", "").strip(),
        data.get("price", "").strip(),
        data.get("status", "即将上市").strip(),
        str(data.get("beds", "3")).strip(),
        str(data.get("baths", "2")).strip(),
        str(data.get("parking", "1")).strip(),
        data.get("sqft", "").strip(),
        data.get("open_house_time", "").strip(),
        data.get("highlights", "").strip(),
        photos_json,
        data.get("agent_id") or 1,
        now,
    )
    if listing_id:
        cur.execute("""
        UPDATE listings
        SET mls_number=?, address=?, city=?, price=?, status=?, beds=?, baths=?, parking=?, sqft=?, open_house_time=?, highlights=?, photos_json=?, agent_id=?, updated_at=?
        WHERE id=?
        """, fields + (listing_id,))
    else:
        cur.execute("""
        INSERT INTO listings (mls_number, address, city, price, status, beds, baths, parking, sqft, open_house_time, highlights, photos_json, agent_id, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, fields)
        listing_id = cur.lastrowid

    conn.commit()
    row = dict(cur.execute("SELECT * FROM listings WHERE id=?", (listing_id,)).fetchone())
    row["photos"] = json.loads(row.get("photos_json") or "[]")
    conn.close()
    return row


def delete_listing(listing_id):
    conn = get_conn()
    conn.execute("DELETE FROM listings WHERE id=?", (listing_id,))
    conn.commit()
    conn.close()


def list_designs():
    conn = get_conn()
    rows = [dict(r) for r in conn.execute("SELECT * FROM saved_designs ORDER BY id DESC").fetchall()]
    for r in rows:
        try:
            r["config"] = json.loads(r.get("config_json") or "{}")
        except Exception:
            r["config"] = {}
    conn.close()
    return rows


def save_design(data):
    conn = get_conn()
    cur = conn.cursor()
    cur.execute("""
    INSERT INTO saved_designs (template_type, colorway, title, config_json)
    VALUES (?, ?, ?, ?)
    """, (
        data.get("template_type", "poster"),
        data.get("colorway", "blue"),
        data.get("title", "Untitled Design"),
        json.dumps(data.get("config", {}), ensure_ascii=False),
    ))
    design_id = cur.lastrowid
    conn.commit()
    row = dict(cur.execute("SELECT * FROM saved_designs WHERE id=?", (design_id,)).fetchone())
    conn.close()
    return row


def delete_design(design_id):
    conn = get_conn()
    conn.execute("DELETE FROM saved_designs WHERE id=?", (design_id,))
    conn.commit()
    conn.close()


if __name__ == "__main__":
    init_db()
    print("Initialized:", DB_PATH)
