INSERT INTO user (id, username, password_hash, display_name, status, created_at, updated_at)
VALUES
    (1, 'admin', '$2a$10$M6m1G4i8m6b6A1Qm9n3suew6X7p7M3hV2w3p3uxsjjXNMTvEihQ6W', 'Admin', 'ENABLED', NOW(), NOW()),
    (2, 'disabled_user', '$2a$10$M6m1G4i8m6b6A1Qm9n3suew6X7p7M3hV2w3p3uxsjjXNMTvEihQ6W', 'Disabled User', 'DISABLED', NOW(), NOW())
ON DUPLICATE KEY UPDATE
    username = VALUES(username),
    password_hash = VALUES(password_hash),
    display_name = VALUES(display_name),
    status = VALUES(status),
    updated_at = VALUES(updated_at);

INSERT INTO warehouse (id, code, name, address, manager, status, created_at, updated_at)
VALUES
    (1, 'WH001', 'Shanghai Warehouse 1', 'No.1 Example Rd, Pudong, Shanghai', 'Zhang San', 'ENABLED', NOW(), NOW()),
    (2, 'WH002', 'Suzhou Warehouse 2', 'No.8 Example Rd, SIP, Suzhou', 'Li Si', 'ENABLED', NOW(), NOW())
ON DUPLICATE KEY UPDATE
    code = VALUES(code),
    name = VALUES(name),
    address = VALUES(address),
    manager = VALUES(manager),
    status = VALUES(status),
    updated_at = VALUES(updated_at);
