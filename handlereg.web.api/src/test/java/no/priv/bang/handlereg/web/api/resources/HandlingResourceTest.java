package no.priv.bang.handlereg.web.api.resources;
/*
 * Copyright 2019-2026 Steinar Bang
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

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.assertj.core.api.Assertions.*;

import java.time.ZonedDateTime;
import java.util.Arrays;
import java.util.Optional;

import jakarta.ws.rs.BadRequestException;
import jakarta.ws.rs.ClientErrorException;
import jakarta.ws.rs.InternalServerErrorException;
import jakarta.ws.rs.NotFoundException;

import org.junit.jupiter.api.Test;

import no.priv.bang.handlereg.services.HandleregException;
import no.priv.bang.handlereg.services.HandleregService;
import no.priv.bang.handlereg.services.NyHandling;
import no.priv.bang.handlereg.services.Oversikt;
import no.priv.bang.handlereg.services.Transaction;

class HandlingResourceTest {

    @Test
    void testGetHandlinger() {
        var handlereg = mock(HandleregService.class);
        when(handlereg.findTransactions(1, 0, 10)).thenReturn(Arrays.asList(Transaction.with().build()));
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        var handlinger = resource.getHandlinger(1, 0, 10);
        assertThat(handlinger).isNotEmpty();
    }

    @Test
    void testGetHandlingerEmpty() {
        var handlereg = mock(HandleregService.class);
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        var handlinger = resource.getHandlinger(1, 0, 10);
        assertThat(handlinger).isEmpty();
    }

    @Test
    void testGetHandlingerWhenExceptionIsThrown() {
        var handlereg = mock(HandleregService.class);
        when(handlereg.findTransactions(anyInt(), anyInt(), anyInt())).thenThrow(HandleregException.class);
        var resource = new HandlingResource();
        resource.handlereg = handlereg;

        assertThrows(InternalServerErrorException.class, () -> resource.getHandlinger(1, 0, 10));
    }

    @Test
    void testGetHandlingeralle() {
        var handlereg = mock(HandleregService.class);
        when(handlereg.findTransactionsAllUsers(0, 10)).thenReturn(Arrays.asList(Transaction.with().build()));
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        var handlinger = resource.getHandlingeralle(0, 10);
        assertThat(handlinger).isNotEmpty();
    }

    @Test
    void testGetHandling() {
        var handlereg = mock(HandleregService.class);
        var transaction = Transaction.with().transactionId(123).build();
        when(handlereg.findTransaction(anyInt())).thenReturn(Optional.of(transaction));
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        var handling = resource.getHandling(123);
        assertThat(handling).isEqualTo(transaction);
    }

    @Test
    void testGetHandlingWhenNotFound() {
        var handlereg = mock(HandleregService.class);
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        assertThatThrownBy(() -> resource.getHandling(123)).isInstanceOf(NotFoundException.class);
    }

    @Test
    void testPutHandling() {
        var handlereg = mock(HandleregService.class);
        var transaction = Transaction.with().transactionId(123).build();
        when(handlereg.modifyExistingTransaction(any())).thenReturn(Optional.of(transaction));
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        var handling = resource.putHandling(123, transaction);
        assertThat(handling).isEqualTo(transaction);
    }

    @Test
    void testPutHandlingWrongTransactionId() {
        var handlereg = mock(HandleregService.class);
        var transaction = Transaction.with().transactionId(123).build();
        when(handlereg.modifyExistingTransaction(any())).thenReturn(Optional.of(transaction));
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        assertThatExceptionOfType(ClientErrorException.class)
            .isThrownBy(() -> resource.putHandling(124, transaction))
            .matches(e -> e.getResponse().getStatus() == 422)
            .withMessage("ID in path parameter does not match ID in body");
    }

    @Test
    void testPutHandlingNullBody() {
        var handlereg = mock(HandleregService.class);
        var transaction = Transaction.with().transactionId(123).build();
        when(handlereg.modifyExistingTransaction(any())).thenReturn(Optional.of(transaction));
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        assertThatExceptionOfType(BadRequestException.class)
            .isThrownBy(() -> resource.putHandling(124, null))
            .withMessage("Missing body");
    }

    @Test
    void testPutHandlingWhenNotFound() {
        var handlereg = mock(HandleregService.class);
        var resource = new HandlingResource();
        var transaction = Transaction.with().transactionId(123).build();
        resource.handlereg = handlereg;
        assertThatThrownBy(() -> resource.putHandling(123, transaction)).isInstanceOf(NotFoundException.class);
    }

    @Test
    void testNyhandling() {
        var handlereg = mock(HandleregService.class);
        var oversikt = Oversikt.with()
            .accountid(1)
            .brukernavn("jd")
            .email("johndoe@gmail.com")
            .fornavn("John")
            .etternavn("Doe")
            .balanse(500)
            .build();
        when(handlereg.registrerHandling(any())).thenReturn(oversikt);
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        var handling = NyHandling.with()
            .username("jd")
            .accountid(1)
            .storeId(1)
            .belop(510)
            .handletidspunkt(ZonedDateTime.now())
            .build();
        var oppdatertOversikt = resource.nyhandling(handling);
        assertEquals(oversikt.balanse(), oppdatertOversikt.balanse());
    }

    @Test
    void testNyhandlingWhenExceptionIsThrown() {
        var handlereg = mock(HandleregService.class);
        when(handlereg.registrerHandling(any())).thenThrow(HandleregException.class);
        var resource = new HandlingResource();
        resource.handlereg = handlereg;
        var handling = NyHandling.with()
            .username("jd")
            .accountid(1)
            .storeId(1)
            .belop(510)
            .handletidspunkt(ZonedDateTime.now())
            .build();
        assertThrows(InternalServerErrorException.class, () -> resource.nyhandling(handling));
    }

}
