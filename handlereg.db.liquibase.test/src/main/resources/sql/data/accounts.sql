--liquibase formatted sql
--changeset sb:example_accounts splitStatements:false stripComments:false
insert into accounts (username) values
 ('jod'),
 ('jad')
