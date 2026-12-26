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

import java.util.List;

import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.InternalServerErrorException;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

import org.apache.shiro.authz.annotation.RequiresRoles;
import org.apache.shiro.authz.annotation.RequiresUser;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import no.priv.bang.handlereg.services.Butikk;
import no.priv.bang.handlereg.services.HandleregService;


@Path("")
@Produces(MediaType.APPLICATION_JSON)
@RequiresUser
@RequiresRoles("handleregbruker")
public class ButikkResource {
    private Logger logger = LoggerFactory.getLogger(ButikkResource.class);

    private static final String SEE_THE_LOG_FOR_DETAILS = ", see the log for details";

    @Inject
    HandleregService handlereg;

    @GET
    @Path("/butikker")
    public List<Butikk> getButikker() {
        try {
            return handlereg.finnButikker();
        } catch (Exception e) {
            String message = "Failed to find the list of stores";
            logger.error(message, e);
            throw new InternalServerErrorException(message + SEE_THE_LOG_FOR_DETAILS);
        }
    }

    @POST
    @Path("/nybutikk")
    @Consumes(MediaType.APPLICATION_JSON)
    public List<Butikk> leggTilButikk(Butikk nybutikk) {
        try {
            return handlereg.leggTilButikk(nybutikk);
        } catch (Exception e) {
            String message = "Failed to add a new store";
            logger.error(message, e);
            throw new InternalServerErrorException(message + SEE_THE_LOG_FOR_DETAILS);
        }
    }


    @POST
    @Path("/endrebutikk")
    @Consumes(MediaType.APPLICATION_JSON)
    public List<Butikk> endreButikk(Butikk endretbutikk) {
        try {
            return handlereg.endreButikk(endretbutikk);
        } catch (Exception e) {
            String message = "Failed to change a store";
            logger.error(message, e);
            throw new InternalServerErrorException(message + SEE_THE_LOG_FOR_DETAILS);
        }
    }

}
