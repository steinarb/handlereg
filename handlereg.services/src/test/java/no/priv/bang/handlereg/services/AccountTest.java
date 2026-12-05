package no.priv.bang.handlereg.services;
/*
 * Copyright 2026 Steinar Bang
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and limitations
 * under the License.
 */

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

import no.priv.bang.osgiservice.users.User;

class AccountTest {

    @Test
    void testCreate() {
        var user = User.with()
            .userid(1)
            .username("jad")
            .email("jad@gmail.com")
            .firstname("Jane")
            .lastname("Doe")
            .build();
        var account = Account.with()
            .accountId(42)
            .user(user)
            .build();

        assertThat(account.accountId()).isEqualTo(42);
        assertThat(account.user()).isEqualTo(user);
    }

    @Test
    void testCopy() {
        var originalUser = User.with()
            .userid(1)
            .username("jad")
            .build();
        var original = Account.with()
            .accountId(42)
            .user(originalUser)
            .build();

        var updatedUser = User.with()
            .userid(2)
            .username("jod")
            .build();
        var copy = Account.with(original)
            .user(updatedUser)
            .build();

        assertThat(copy.accountId()).isEqualTo(42);
        assertThat(copy.user()).isEqualTo(updatedUser);
        assertThat(original.user()).isEqualTo(originalUser);
    }

    @Test
    void testDefault() {
        var account = Account.with().build();

        assertThat(account.accountId()).isZero();
        assertThat(account.user()).isNull();
    }
}
