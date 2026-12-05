package no.priv.bang.handlereg.services;
/*
 * Copyright 2018-2026 Steinar Bang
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

import java.time.ZonedDateTime;

public record Transaction(
    int transactionId,
    ZonedDateTime handletidspunkt,
    String butikk,
    int storeId,
    double belop,
    Integer accountId)
{

    public static Builder with() {
        return new Builder();
    }

    public static Builder with(Transaction bean) {
        var builder = new Builder();
        builder.transactionId = bean.transactionId();
        builder.handletidspunkt = bean.handletidspunkt();
        builder.butikk = bean.butikk();
        builder.storeId = bean.storeId();
        builder.belop = bean.belop();
        builder.accountId = bean.accountId();
        return builder;
    }

    public static class Builder {
        private int transactionId = -1;
        private ZonedDateTime handletidspunkt;
        private String butikk;
        private int storeId = -1;
        private double belop;
        private Integer accountId = null;

        private Builder() {}

        public Transaction build() {
            return new Transaction(transactionId, handletidspunkt, butikk, storeId, belop, accountId);
        }

        public Builder transactionId(int transactionId) {
            this.transactionId = transactionId;
            return this;
        }

        public Builder handletidspunkt(ZonedDateTime handletidspunkt) {
            this.handletidspunkt = handletidspunkt;
            return this;
        }

        public Builder butikk(String butikk) {
            this.butikk = butikk;
            return this;
        }

        public Builder storeId(int storeId) {
            this.storeId = storeId;
            return this;
        }

        public Builder belop(double belop) {
            this.belop = belop;
            return this;
        }

        public Builder accountId(int accountId) {
            this.accountId  = accountId;
            return this;
        }
    }
}
