--liquibase formatted sql
--changeset sb:example_favourites splitStatements:false stripComments:false
insert into favourites (account_id, store_id, rekkefolge) values
 (1, 1, 2),
 (2, 1, 1),
 (1, 136, 1)
