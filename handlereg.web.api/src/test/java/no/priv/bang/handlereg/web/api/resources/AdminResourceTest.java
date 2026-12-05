package no.priv.bang.handlereg.web.api.resources;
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
import static org.mockito.Mockito.*;

import java.util.List;

import org.junit.jupiter.api.Test;

import no.priv.bang.handlereg.services.Account;
import no.priv.bang.handlereg.services.HandleregService;

public class AdminResourceTest {

    @Test
    void testGetAccounts() {
        var handlereg = mock(HandleregService.class);
        var foundAccounts = List.of(Account.with().accountId(1).build(), Account.with().accountId(2).build());
        when(handlereg.findAccounts()).thenReturn(foundAccounts);
        var resource = new AdminResource();
        resource.handlereg = handlereg;

        List<Account> accounts = resource.getAccounts();
        assertThat(accounts).isNotEmpty();
    }

}
