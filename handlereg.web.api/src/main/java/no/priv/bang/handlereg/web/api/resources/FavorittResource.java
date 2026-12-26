package no.priv.bang.handlereg.web.api.resources;

import java.util.List;

import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.MediaType;

import org.apache.shiro.authz.annotation.RequiresRoles;
import org.apache.shiro.authz.annotation.RequiresUser;

import no.priv.bang.handlereg.services.Favoritt;
import no.priv.bang.handlereg.services.Favorittpar;
import no.priv.bang.handlereg.services.HandleregService;
import no.priv.bang.handlereg.services.NyFavoritt;

@Path("")
@Produces(MediaType.APPLICATION_JSON)
@RequiresUser
@RequiresRoles("handleregbruker")
public class FavorittResource {

    @Inject
    HandleregService handlereg;

    @GET
    @Path("favoritter")
    public List<Favoritt> getFavoritter(@QueryParam("username") String username) {
        return handlereg.finnFavoritter(username);
    }

    @POST
    @Path("favoritt/leggtil")
    @Consumes(MediaType.APPLICATION_JSON)
    public List<Favoritt> leggTilFavoritt(NyFavoritt nyFavoritt) {
        return handlereg.leggTilFavoritt(nyFavoritt);
    }

    @POST
    @Path("favoritt/slett")
    @Consumes(MediaType.APPLICATION_JSON)
    public List<Favoritt> slettFavoritt(Favoritt favorittSomSkalSlettes) {
        return handlereg.slettFavoritt(favorittSomSkalSlettes);
    }

    @POST
    @Path("favoritter/bytt")
    @Consumes(MediaType.APPLICATION_JSON)
    public List<Favoritt> byttRekkefolge(Favorittpar favoritterSomSkalBytteRekkefolge) {
        return handlereg.byttRekkefolge(favoritterSomSkalBytteRekkefolge);
    }

}
