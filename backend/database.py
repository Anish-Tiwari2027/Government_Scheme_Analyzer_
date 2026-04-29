from sqlalchemy import create_engine, Column, String, Integer, MetaData, Table

# Create SQLite DB
engine = create_engine("sqlite:///contacts.db", echo=True)

metadata = MetaData()

# Define table
contacts = Table(
    "contacts",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("name", String),
    Column("phone", String),
)

# Create table
metadata.create_all(engine)